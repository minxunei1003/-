import { useEffect, useState } from 'react';
import { SHARE_SCRIPTS, SHARE_TIPS, STITCH_IMAGES } from '../data/healthData';
import type { ShareDraft } from '../types/health';
import { downloadShareCardPng } from '../utils/cardCanvas';
import { CompanionBanner } from './CompanionBanner';
import { ResilientImage } from './ResilientImage';

interface ShareCardScreenProps {
  draft: ShareDraft;
}

type CardTheme = 'beige' | 'green' | 'white';

const THEME_OPTIONS: Array<{
  id: CardTheme;
  label: string;
  swatchClass: string;
}> = [
  {
    id: 'beige',
    label: '溫潤米色',
    swatchClass: 'bg-light-surface-container text-light-on-surface',
  },
  {
    id: 'green',
    label: '清晨綠意',
    swatchClass: 'bg-light-secondary-container text-light-on-secondary-container',
  },
  {
    id: 'white',
    label: '簡約素白',
    swatchClass: 'bg-light-surface-container-lowest text-light-on-surface',
  },
];

export function ShareCardScreen({ draft }: ShareCardScreenProps) {
  const [theme, setTheme] = useState<CardTheme>(draft.theme || 'beige');
  const [title, setTitle] = useState(draft.title || '早安平安・正確喝水保健康');
  const [body, setBody] = useState(
    draft.body ||
      '蘋果無論早晚吃營養都一樣！每天記得少量多次喝足溫開水，照顧自己也提醒親友別信偏方。'
  );
  const [badgeText, setBadgeText] = useState(draft.badgeText || '衛福部實證正確資訊');
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    setTitle(draft.title);
    setBody(draft.body);
    if (draft.badgeText) setBadgeText(draft.badgeText);
    if (draft.theme) setTheme(draft.theme);
  }, [draft]);

  const todayFormatted = (() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}.${m}.${d}`;
  })();

  const cardBackgroundClass =
    theme === 'green'
      ? 'bg-light-secondary-container'
      : theme === 'white'
      ? 'bg-light-surface-container-lowest'
      : 'bg-light-surface-container';

  const handleShareToLine = async () => {
    const formattedShareText = `【${title}】\n${body}\n\n（${badgeText}・康健查核 AI 實證圖卡）`;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(formattedShareText);
      }
    } catch {
      // Ignore clipboard write failure in restricted contexts
    }

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title,
          text: formattedShareText,
        });
        setFeedbackMessage('已完成分享！您也可以同時下載圖卡圖片喔。');
        return;
      } catch {
        // User cancelled or Web Share unsupported in iframe
      }
    }

    setFeedbackMessage('已為您複製溫暖分享文字！打開 LINE 親友群組長按即可貼上送出。');
  };

  const handleDownloadImage = async () => {
    setIsDownloading(true);
    setFeedbackMessage(null);
    try {
      await downloadShareCardPng({
        title: title || '早安平安・正確喝水保健康',
        body,
        badgeText,
        theme,
        imageUrl: STITCH_IMAGES.healthCardMorning,
        dateLabel: todayFormatted,
      });
      setFeedbackMessage('已將大字體健康圖卡儲存成圖片！');
    } catch {
      setFeedbackMessage('圖卡產生時遇到狀況，請再點一次儲存圖片試試看。');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <>
      {/* Page Title */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          正確資訊圖文製作分享區
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          將查核後的正確衛教知識做成大字體長輩圖，安心轉傳給家人與朋友群組。
        </p>
      </section>

      {/* Interactive Q-Version Kid Companion */}
      <CompanionBanner tips={SHARE_TIPS} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Live Shareable Health Card Preview */}
        <section className="lg:col-span-6 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            圖卡即時預覽
          </span>

          <article
            id="cardPreview"
            className={`rounded-xl ${cardBackgroundClass} border-2 border-light-primary overflow-hidden flex flex-col transition-colors duration-state-change ease-state-change`}
          >
            <div className="relative">
              <ResilientImage
                src={STITCH_IMAGES.healthCardMorning}
                alt="清晨綠茶與溫開水插畫"
                className="w-full h-44 sm:h-52 object-cover"
                fallbackIcon="wb_sunny"
              />
              <span
                role="status"
                className="absolute top-gutter-md left-gutter-md inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-success-container text-light-on-success-container"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-md">{badgeText}</span>
              </span>
            </div>

            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-display text-display-lg-mobile text-light-primary text-balance">
                {title || '早安平安・正確喝水保健康'}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                {body}
              </p>
              <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  康健查核 AI 實證圖卡
                </span>
                <span className="font-label text-label-sm text-light-primary tabular-nums">
                  {todayFormatted}
                </span>
              </div>
            </div>
          </article>
        </section>

        {/* Simple Customization Controls */}
        <section className="lg:col-span-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          {/* Theme Picker */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">選擇圖卡底色風格</span>
            <div className="grid grid-cols-3 gap-gutter-sm">
              {THEME_OPTIONS.map((opt) => {
                const isSelected = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTheme(opt.id)}
                    className={`min-h-12 px-gutter-sm rounded font-label text-label-md transition-all ${
                      opt.swatchClass
                    } ${
                      isSelected
                        ? 'border-2 border-light-primary'
                        : 'border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Edit Greeting Title */}
          <label className="w-full flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">修改問候標題</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="早安平安・正確喝水保健康"
              className="w-full min-h-12 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-lg focus:border-light-primary focus:ring-2 focus:ring-light-primary"
            />
          </label>

          {/* Edit Body Text */}
          <label className="w-full flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">修改圖卡內文</span>
            <textarea
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary"
            />
          </label>

          {/* Polite Sharing Scripts */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">
              一鍵套用善意轉傳話術
            </span>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              以「一起看來源」取代指責，群組提醒更溫暖
            </p>
            <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
              {SHARE_SCRIPTS.map((script) => (
                <button
                  key={script.label}
                  type="button"
                  onClick={() => setBody(script.body)}
                  className="text-left min-h-12 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-secondary-container transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-body text-body-md">{script.label}</span>
                </button>
              ))}
            </div>
          </div>

          {feedbackMessage && (
            <div
              role="status"
              className="rounded bg-light-success-container text-light-on-success-container px-gutter-md py-gutter-sm flex items-center gap-gutter-xs"
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                check_circle
              </span>
              <span className="font-label text-label-md">{feedbackMessage}</span>
            </div>
          )}

          {/* Share Actions */}
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => void handleShareToLine()}
              className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-14 px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                send
              </span>
              <span className="font-label text-label-lg">一鍵分享到 LINE 親友群組</span>
            </button>

            <button
              type="button"
              onClick={() => void handleDownloadImage()}
              disabled={isDownloading}
              className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-12 px-gutter-lg py-gutter-sm rounded bg-light-surface-container-lowest text-light-primary border border-light-outline hover:bg-light-secondary-container disabled:opacity-60 transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                download
              </span>
              <span className="font-label text-label-lg">
                {isDownloading ? '正在產生圖卡...' : '儲存圖片到手機相簿'}
              </span>
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
