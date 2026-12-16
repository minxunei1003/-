import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { DEFAULT_RUMOR_RESULT, PASTE_TIPS, SAMPLE_RUMORS } from '../data/healthData';
import type { RumorCheckResult, ShareDraft } from '../types/health';
import { createVoiceRecognizer } from '../utils/speech';
import { CompanionBanner } from './CompanionBanner';

interface PasteCheckScreenProps {
  onSpeakText: (text: string) => void;
  onShareDraft: (draft: ShareDraft) => void;
}

export function PasteCheckScreen({ onSpeakText, onShareDraft }: PasteCheckScreenProps) {
  const [rumorText, setRumorText] = useState(SAMPLE_RUMORS[0]);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [result, setResult] = useState<RumorCheckResult>(DEFAULT_RUMOR_RESULT);
  const [isLoading, setIsLoading] = useState(false);
  const [hasCustomResult, setHasCustomResult] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [helperNotice, setHelperNotice] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const recognizerRef = useRef<{ start: () => void; stop: () => void } | null>(null);

  const handlePasteFromClipboard = async () => {
    setErrorMessage(null);
    try {
      if (navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
        const clipText = await navigator.clipboard.readText();
        if (clipText && clipText.trim().length > 0) {
          setRumorText(clipText.trim());
          setHelperNotice('已幫您貼上剪貼簿裡的文字！');
          return;
        }
      }
    } catch {
      // Clipboard access denied or unavailable; fall through to sample rumor cycling
    }
    const nextIdx = (sampleIdx + 1) % SAMPLE_RUMORS.length;
    setSampleIdx(nextIdx);
    setRumorText(SAMPLE_RUMORS[nextIdx]);
    setHelperNotice('已幫您填入常見網路傳言範例，也可以直接修改文字。');
  };

  const handleScreenshotChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setHelperNotice('已載入截圖！點「開始 AI 查核」即可辨識圖片內容。');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleVoiceInput = () => {
    setErrorMessage(null);
    if (isListening && recognizerRef.current) {
      recognizerRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognizer = createVoiceRecognizer({
      onTranscript: (transcript) => {
        setRumorText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setHelperNotice('已將您的語音轉成文字！');
      },
      onEnd: () => {
        setIsListening(false);
      },
      onError: (msg) => {
        setIsListening(false);
        setHelperNotice(msg);
      },
    });

    if (!recognizer) {
      setHelperNotice('目前的瀏覽器不支援語音輸入，請直接打字或貼上 LINE 訊息喔。');
      return;
    }

    recognizerRef.current = recognizer;
    setIsListening(true);
    setHelperNotice('請對著麥克風說出想查核的健康訊息...');
    try {
      recognizer.start();
    } catch {
      setIsListening(false);
      setHelperNotice('無法啟動麥克風，請確認瀏覽器權限。');
    }
  };

  const handleVerify = async () => {
    if (!rumorText.trim() && !imagePreview) {
      setErrorMessage('請先貼上訊息文字、網址，或上傳一張截圖喔。');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setHelperNotice(null);

    try {
      const response = await fetch('/api/verify-rumor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: rumorText.trim(),
          imageBase64: imagePreview ?? undefined,
        }),
      });

      const data = (await response.json()) as RumorCheckResult & { error?: string };
      if (!response.ok) {
        setErrorMessage(data.error || 'AI 查核暫時失敗，請稍後再試。');
        return;
      }

      setResult(data);
      setHasCustomResult(true);
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      setErrorMessage('網路連線異常，請確認網路後再試一次。');
    } finally {
      setIsLoading(false);
    }
  };

  const getBadgeStyle = () => {
    if (result.status === 'verified') {
      return {
        container: 'bg-light-success-container text-light-on-success-container',
        icon: 'verified',
      };
    }
    if (result.status === 'false') {
      return {
        container: 'bg-light-error-container text-light-on-error-container',
        icon: 'cancel',
      };
    }
    return {
      container: 'bg-light-warning-container text-light-on-warning-container',
      icon: 'warning',
    };
  };

  const badgeStyle = getBadgeStyle();

  const handleSpeakResult = () => {
    const speechBody = `${result.statusLabel}。${result.headline}。${result.summary}。風險提醒與生活建議：${result.riskAdvice}`;
    onSpeakText(speechBody);
  };

  const handleTurnIntoCard = () => {
    onShareDraft({
      title: '早安平安・一起查證更健康',
      body: result.shareGreeting || result.summary,
      badgeText: '衛福部實證正確資訊',
      theme: 'beige',
    });
  };

  return (
    <>
      {/* Page Title */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          網路資料貼上查核區
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          將 LINE 轉傳文字、文章網址或網頁截圖放進來，AI 馬上幫您比對專業醫學資料庫。
        </p>
      </section>

      {/* Interactive Q-Version Kid Companion */}
      <CompanionBanner tips={PASTE_TIPS} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Paste & Upload Input Card */}
        <section className="lg:col-span-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">
              貼上訊息文字或文章網址
            </span>
            <textarea
              id="rumorInput"
              rows={4}
              value={rumorText}
              onChange={(e) => setRumorText(e.target.value)}
              placeholder="請長按貼上 LINE 訊息或網址..."
              className="w-full p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-lg placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary"
            />
          </label>

          {/* Screenshot Preview if uploaded */}
          {imagePreview && (
            <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-sm flex items-center gap-gutter-sm">
              <img
                src={imagePreview}
                alt="已上傳的截圖預覽"
                className="w-16 h-16 rounded object-cover border border-light-outline-variant shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-label text-label-md text-light-on-surface truncate">
                  已附加截圖照片
                </p>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  按下「開始 AI 查核」將一併辨識
                </p>
              </div>
              <button
                type="button"
                onClick={() => setImagePreview(null)}
                aria-label="移除已上傳截圖"
                className="w-10 h-10 rounded-full flex items-center justify-center text-light-error hover:bg-light-error-container transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          )}

          {/* Quick Input Helpers: Clipboard + Screenshot + Voice */}
          <div className="grid grid-cols-3 gap-gutter-xs">
            <button
              type="button"
              onClick={handlePasteFromClipboard}
              className="inline-flex flex-col items-center justify-center gap-1 min-h-14 px-gutter-xs py-gutter-xs rounded bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                content_paste
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">貼上訊息</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex flex-col items-center justify-center gap-1 min-h-14 px-gutter-xs py-gutter-xs rounded bg-light-surface-container-lowest text-light-primary border border-light-outline hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add_photo_alternate
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">上傳截圖</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleScreenshotChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={handleVoiceInput}
              className={`inline-flex flex-col items-center justify-center gap-1 min-h-14 px-gutter-xs py-gutter-xs rounded border transition-colors duration-state-change ease-state-change ${
                isListening
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-primary border-light-outline hover:bg-light-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isListening ? 'mic_off' : 'mic'}
              </span>
              <span className="font-label text-label-sm whitespace-nowrap">
                {isListening ? '停止語音' : '語音輸入'}
              </span>
            </button>
          </div>

          {helperNotice && (
            <p className="font-body text-label-sm text-light-primary bg-light-secondary-container/60 rounded px-gutter-md py-gutter-xs">
              {helperNotice}
            </p>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="rounded bg-light-error-container text-light-on-error-container p-gutter-md flex items-start gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                error
              </span>
              <p className="font-body text-body-md">{errorMessage}</p>
            </div>
          )}

          {/* Primary Action */}
          <button
            type="button"
            onClick={handleVerify}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-14 px-gutter-xl py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.98] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-all duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isLoading ? 'hourglass_top' : 'fact_check'}
            </span>
            <span className="font-label text-label-lg">
              {isLoading ? '正在比對實證資料...' : '開始 AI 查核'}
            </span>
          </button>
        </section>

        {/* AI Verification Result */}
        <section ref={resultRef} className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              AI 查核結果
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {isLoading ? '比對資料庫中...' : hasCustomResult ? 'AI 即時比對完成' : '已完成比對'}
            </span>
          </div>

          <article
            className={`rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md transition-opacity duration-surface-enter ease-surface-enter ${
              isLoading ? 'opacity-50' : 'opacity-100'
            }`}
          >
            <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <span
                role="status"
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full ${badgeStyle.container}`}
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  {badgeStyle.icon}
                </span>
                <span className="font-label text-label-md">{result.statusLabel}</span>
              </span>

              <button
                type="button"
                onClick={handleSpeakResult}
                aria-label="朗讀查核結果"
                className="inline-flex items-center gap-gutter-xs min-h-10 px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary hover:bg-light-secondary-container transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  volume_up
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">唸給我聽</span>
              </button>
            </header>

            {/* 1. 一句話結論 */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">一句話結論</span>
              <h3 className="font-title text-title-lg text-light-on-surface">{result.headline}</h3>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                {result.summary}
              </p>
            </div>

            {/* 2. 風險提醒與下一步 */}
            <div className="rounded bg-light-warning-container p-gutter-md flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-on-warning-container shrink-0"
                aria-hidden="true"
              >
                health_and_safety
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-warning-container">
                  風險提醒與生活建議
                </span>
                <p className="font-body text-body-md text-light-on-warning-container">
                  {result.riskAdvice}
                </p>
              </div>
            </div>

            {/* 3. 明確證據來源 */}
            <div className="rounded bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-primary">
                明確證據來源（點擊查看原文）
              </span>
              <div className="flex flex-col gap-gutter-xs">
                {result.sources.map((src, idx) => (
                  <a
                    key={`${src.url}-${idx}`}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-gutter-sm min-h-12 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-secondary-container transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-body text-body-md">{src.title}</span>
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* 4. 善意轉傳 / 跨代共查 */}
            <footer className="flex flex-col gap-gutter-xs pt-gutter-xs">
              <button
                type="button"
                onClick={handleTurnIntoCard}
                className="w-full inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-md rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  share
                </span>
                <span className="font-label text-label-lg">轉成善意圖卡・與家人一起看</span>
              </button>
            </footer>
          </article>
        </section>
      </div>
    </>
  );
}
