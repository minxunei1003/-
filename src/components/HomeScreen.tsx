import { useState } from 'react';
import { DAILY_MYTHS, HOME_TIPS, STITCH_IMAGES } from '../data/healthData';
import type { ScreenId, ShareDraft } from '../types/health';
import { ResilientImage } from './ResilientImage';

interface HomeScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onShareDraft: (draft: ShareDraft) => void;
}

const CORE_ZONES: Array<{
  id: ScreenId;
  title: string;
  actionLabel: string;
  image: string;
  alt: string;
  fallbackIcon: string;
  delayClass: string;
}> = [
  {
    id: 'pro',
    title: '專業資料查核',
    actionLabel: '查實證百科',
    image: STITCH_IMAGES.zoneProDatabase,
    alt: '專業醫學百科與實證盾牌插畫',
    fallbackIcon: 'fact_check',
    delayClass: 'animate-enter-delay-1',
  },
  {
    id: 'paste',
    title: '網路資料貼上',
    actionLabel: '貼訊息或截圖',
    image: STITCH_IMAGES.zonePasteCheck,
    alt: '放大鏡查核手機訊息插畫',
    fallbackIcon: 'content_paste_search',
    delayClass: 'animate-enter-delay-2',
  },
  {
    id: 'med',
    title: '如何用藥查核',
    actionLabel: '拍藥袋查吃法',
    image: STITCH_IMAGES.medGuidePouch,
    alt: '處方藥袋與用藥指南插畫',
    fallbackIcon: 'medication',
    delayClass: 'animate-enter-delay-3',
  },
  {
    id: 'share',
    title: '正確圖文分享',
    actionLabel: '做圖卡傳 LINE',
    image: STITCH_IMAGES.healthCardMorning,
    alt: '早安健康圖卡插畫',
    fallbackIcon: 'share',
    delayClass: 'animate-enter-delay-4',
  },
];

export function HomeScreen({ onNavigate, onShareDraft }: HomeScreenProps) {
  const [homeTipIdx, setHomeTipIdx] = useState(0);
  const [mythIndex, setMythIndex] = useState(0);
  const [isMythFading, setIsMythFading] = useState(false);

  const currentMyth = DAILY_MYTHS[mythIndex];

  const handleCycleTip = () => {
    setHomeTipIdx((prev) => (prev + 1) % HOME_TIPS.length);
  };

  const handleSwitchMyth = (delta: number) => {
    setIsMythFading(true);
    window.setTimeout(() => {
      setMythIndex((prev) => (prev + delta + DAILY_MYTHS.length) % DAILY_MYTHS.length);
      setIsMythFading(false);
    }, 140);
  };

  const handleTurnMythIntoCard = () => {
    onShareDraft({
      title: currentMyth.shareTitle,
      body: currentMyth.shareBody,
      badgeText: '衛福部實證正確資訊',
      theme: 'beige',
    });
  };

  return (
    <>
      {/* Greeting & Quick Paste Hero with Interactive Q-Version Kid Mascot */}
      <section className="animate-enter rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <button
            type="button"
            onClick={handleCycleTip}
            aria-label="點擊健康小幫手看更多提醒"
            className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 border-light-primary bg-light-surface-container-lowest hover:scale-105 active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <ResilientImage
              src={STITCH_IMAGES.chibiMascot}
              alt="Q版健康小幫手吉祥物"
              className="w-full h-full object-cover"
              fallbackIcon="face"
            />
          </button>
          <div className="flex-1 flex flex-col gap-gutter-xs min-w-0">
            <button
              type="button"
              onClick={handleCycleTip}
              className="self-start inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:bg-light-surface-variant transition-colors"
            >
              點我互動・健康小幫手
            </button>
            <h1 className="font-display text-title-lg lg:text-headline-md text-light-on-surface text-balance">
              早安！收到健康訊息，先查一下更安心
            </h1>
          </div>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          {HOME_TIPS[homeTipIdx]}
        </p>

        <button
          type="button"
          onClick={() => onNavigate('paste')}
          className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-14 px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-all duration-state-change ease-state-change"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            content_paste_search
          </span>
          <span className="font-label text-label-lg">貼上 LINE 訊息或截圖查核</span>
        </button>
      </section>

      {/* 4 Core Functional Zones with Matching Illustrations */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            四大健康查核專區
          </h2>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            點擊圖片進入
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {CORE_ZONES.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => onNavigate(zone.id)}
              className={`animate-enter ${zone.delayClass} group h-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col hover:bg-light-surface-container-low hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-all duration-state-change ease-state-change`}
            >
              <div className="w-full h-32 lg:h-36 overflow-hidden bg-light-surface-container">
                <ResilientImage
                  src={zone.image}
                  alt={zone.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter ease-surface-enter"
                  fallbackIcon={zone.fallbackIcon}
                />
              </div>
              <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-xs w-full">
                <h3 className="font-title text-title-md text-light-on-surface text-balance">
                  {zone.title}
                </h3>
                <span className="font-label text-label-sm text-light-primary inline-flex items-center gap-gutter-xs">
                  <span>{zone.actionLabel}</span>
                  <span
                    className="material-symbols-outlined text-label-md group-hover:translate-x-0.5 transition-transform duration-state-change ease-state-change"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Daily Verified Highlight */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            今日熱門健康謠言破解
          </h2>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={() => handleSwitchMyth(-1)}
              aria-label="上一則謠言破解"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container border border-light-outline-variant text-light-primary hover:bg-light-secondary-container active:scale-95 transition-transform duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums min-w-[3ch] text-center">
              {mythIndex + 1} / {DAILY_MYTHS.length}
            </span>
            <button
              type="button"
              onClick={() => handleSwitchMyth(1)}
              aria-label="下一則謠言破解"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container border border-light-outline-variant text-light-primary hover:bg-light-secondary-container active:scale-95 transition-transform duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        <article
          className={`rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md transition-opacity duration-surface-enter ease-surface-enter ${
            isMythFading ? 'opacity-40' : 'opacity-100'
          }`}
        >
          <header className="flex items-start justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span
                role="status"
                className="self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  cancel
                </span>
                <span className="font-label text-label-md">{currentMyth.badgeLabel}</span>
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface mt-gutter-xs">
                {currentMyth.title}
              </h3>
            </div>
          </header>

          <div>
            <p className="font-body text-body-lg text-light-on-surface text-pretty">
              {currentMyth.body}
            </p>
            <a
              href={currentMyth.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-gutter-sm inline-flex items-center gap-gutter-xs text-light-primary hover:underline"
            >
              <span className="font-label text-label-md">{currentMyth.source}</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>

          <footer className="flex items-center gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={handleTurnMythIntoCard}
              className="flex-1 inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-md rounded bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-variant active:scale-[0.98] transition-all duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                image
              </span>
              <span className="font-label text-label-lg">轉成正確圖卡提醒親友</span>
            </button>
          </footer>
        </article>
      </section>
    </>
  );
}
