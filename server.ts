import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function parseBase64Image(dataUrl: string, fallbackMime?: string): { data: string; mimeType: string } | null {
  const trimmed = dataUrl.trim();
  const match = /^data:([^;]+);base64,(.+)$/.exec(trimmed);
  if (match) {
    return {
      mimeType: match[1],
      data: match[2],
    };
  }
  if (trimmed.length > 0 && fallbackMime) {
    return {
      mimeType: fallbackMime,
      data: trimmed,
    };
  }
  return null;
}

function handleGeminiError(res: Response, err: unknown): void {
  const message = err instanceof Error ? err.message : String(err);
  if (message === 'MISSING_API_KEY') {
    res.status(503).json({
      error: '尚未設定 GEMINI_API_KEY，請於 AI Studio 的 Settings > Secrets 面板確認金鑰設定。',
    });
    return;
  }
  if (message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')) {
    res.status(403).json({
      error: 'Gemini API 金鑰權限不足或無效，請於 Settings > Secrets 面板檢查您的 API 金鑰。',
    });
    return;
  }
  if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
    res.status(429).json({
      error: '目前查核請求較多，已達免費額度上限，請稍候再試或檢查 Settings > Secrets 的計費設定。',
    });
    return;
  }
  console.error('Gemini API error:', err);
  res.status(502).json({
    error: 'AI 查核服務暫時無法連線，請稍後再試一次。',
  });
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  app.post('/api/verify-rumor', async (req: Request, res: Response) => {
    try {
      const body = req.body as { text?: string; imageBase64?: string; mimeType?: string };
      const text = typeof body.text === 'string' ? body.text.trim() : '';
      const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64 : '';
      const parsedImage = imageBase64 ? parseBase64Image(imageBase64, body.mimeType) : null;

      if (!text && !parsedImage) {
        res.status(400).json({ error: '請輸入要查核的訊息文字、網址，或上傳一張截圖。' });
        return;
      }

      const ai = createGeminiClient();

      const promptText = text
        ? `請協助查核以下網路健康訊息或傳言：\n「${text}」`
        : '請辨識這張截圖中的健康訊息內容，並以台灣衛福部與實證醫學立場進行查核。';

      const inputContent = parsedImage
        ? [
            {
              type: 'image' as const,
              mime_type: parsedImage.mimeType,
              data: parsedImage.data,
            },
            {
              type: 'text' as const,
              text: promptText,
            },
          ]
        : promptText;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: inputContent,
        store: false,
        system_instruction:
          '你是「康健查核」的台灣樂齡健康資訊查核專家。請使用繁體中文（台灣用語）與親切、不指責長輩的語氣回答。' +
          '請依據台灣衛生福利部國民健康署、食品藥物管理署（TFDA）與實證醫學共識進行查核。' +
          '回答必須精簡、大字體易讀：' +
          '1) status 僅能為 "verified"（經實證為真）、"uncertain"（部分存疑・無科學根據）或 "false"（不實健康謠言）；' +
          '2) statusLabel 為對應中文標籤；' +
          '3) headline 為一句話結論標題（15-24字以內）；' +
          '4) summary 為 1-2 句白話說明（40-70字）；' +
          '5) riskAdvice 為具體的風險提醒與日常安全建議（不建議自行停藥或購買高價偏方）；' +
          '6) shareGreeting 為一句適合傳到家族 LINE 群組的溫暖善意分享句（強調「一起看來源」與關心）；' +
          '7) sources 提供 2 個真實相關的台灣官方權威網站（如 https://www.hpa.gov.tw/ 衛生福利部國民健康署、https://www.fda.gov.tw/ 衛福部食藥署闢謠專區、https://health99.hpa.gov.tw/ 健康九九+ 衛教資源網、https://tfc-taiwan.org.tw/ 台灣事實查核中心）。',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              status: { type: 'string', enum: ['verified', 'uncertain', 'false'] },
              statusLabel: { type: 'string' },
              headline: { type: 'string' },
              summary: { type: 'string' },
              riskAdvice: { type: 'string' },
              shareGreeting: { type: 'string' },
              sources: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    url: { type: 'string' },
                  },
                  required: ['title', 'url'],
                },
              },
            },
            required: ['status', 'statusLabel', 'headline', 'summary', 'riskAdvice', 'shareGreeting', 'sources'],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'AI 未回傳查核結果，請再試一次。' });
        return;
      }

      const parsed = JSON.parse(raw) as Record<string, unknown>;
      res.json(parsed);
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  app.post('/api/check-medication', async (req: Request, res: Response) => {
    try {
      const body = req.body as { query?: string; imageBase64?: string; mimeType?: string };
      const query = typeof body.query === 'string' ? body.query.trim() : '';
      const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64 : '';
      const parsedImage = imageBase64 ? parseBase64Image(imageBase64, body.mimeType) : null;

      if (!query && !parsedImage) {
        res.status(400).json({ error: '請輸入藥品名稱，或拍攝／上傳藥袋或藥盒照片。' });
        return;
      }

      const ai = createGeminiClient();

      const promptText = parsedImage
        ? `請辨識這張藥袋、藥盒或藥錠照片中的藥品資訊${query ? `（使用者補充文字：${query}）` : ''}，並整理給台灣長輩容易閱讀的用藥安全說明。`
        : `請查詢台灣常見藥品「${query}」的用藥安全說明、外觀特徵與飲食交互作用提醒。`;

      const inputContent = parsedImage
        ? [
            {
              type: 'image' as const,
              mime_type: parsedImage.mimeType,
              data: parsedImage.data,
            },
            {
              type: 'text' as const,
              text: promptText,
            },
          ]
        : promptText;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: inputContent,
        store: false,
        system_instruction:
          '你是「康健查核」的台灣樂齡用藥安全顧問。請使用繁體中文（台灣用語）與大白話整理藥品安全資訊。' +
          '若是從藥袋照片辨識，請優先讀取照片上的藥名、劑量、用法用量與注意事項；若照片無法辨識特定欄位或僅有藥名查詢，請以台灣衛福部食藥署核准常見適應症說明，並明確提醒以實際處方箋與醫師／藥師指示為準，切勿捏造許可證字號（如果不確定確切字號，licenseNumber 請填「請核對藥袋標示或至食藥署系統查詢」）。',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              categoryBadge: { type: 'string' },
              name: { type: 'string' },
              licenseNumber: { type: 'string' },
              appearanceDescription: { type: 'string' },
              appearanceHint: { type: 'string' },
              dosageTitle: { type: 'string' },
              dosageDetail: { type: 'string' },
              interactionWarningTitle: { type: 'string' },
              interactionWarningDetail: { type: 'string' },
              sideEffects: { type: 'string' },
              clinicReminder: { type: 'string' },
              fdaUrl: { type: 'string' },
            },
            required: [
              'categoryBadge',
              'name',
              'licenseNumber',
              'appearanceDescription',
              'appearanceHint',
              'dosageTitle',
              'dosageDetail',
              'interactionWarningTitle',
              'interactionWarningDetail',
              'sideEffects',
              'clinicReminder',
              'fdaUrl',
            ],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'AI 無法辨識此藥品資訊，請確認照片清晰或輸入完整藥名。' });
        return;
      }

      const parsed = JSON.parse(raw) as Record<string, unknown>;
      res.json(parsed);
    } catch (err) {
      handleGeminiError(res, err);
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
