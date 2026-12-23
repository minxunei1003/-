import type { ReactNode } from 'react';
import { STITCH_IMAGES } from '../data/healthData';
import type { ScreenId } from '../types/health';
import { ResilientImage } from './ResilientImage';

interface AppShellProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  isSpeaking: boolean;
  onToggleSpeak: () => void;
  children: ReactNode;
}

const DESKTOP_NAV_ITEMS: Array<{ id: ScreenId; label: string }> = [
  { id: 'home', label: '首頁' },
  { id: 'paste', label: '網路查核' },
  { id: 'med', label: '用藥查詢' },
  { id: 'pro', label: '專業資料' },
  { id: 'share', label: '圖文分享' },
];

const MOBILE_BOTTOM_TABS: Array<{ id: ScreenId; label: string; icon: string }> = [
  { id: 'home', label: '首頁', icon: 'home' },
  { id: 'paste', label: '網路查核', icon: 'content_paste_search' },
  { id: 'med', label: '用藥查詢', icon: 'medication' },
  { id: 'share', label: '圖文分享', icon: 'share' },
];

export function AppShell({
  activeScreen,
  onNavigate,
  isSpeaking,
  onToggleSpeak,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-[100dvh] w-full bg-light-surface text-light-on-surface flex flex-col">
      {/* Shared Top Header */}
      <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant pt-[env(safe-area-inset-top)]">
        <div className="w-full max-w-md md:max-w-3xl lg:max-w-5xl mx-auto px-page-margin py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-gutter-sm text-left shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-md"
          >
            <ResilientImage
              src={STITCH_IMAGES.brandLogo}
              alt="康健查核品牌 Logo"
              className="w-11 h-11 rounded-md object-cover border border-light-outline-variant shrink-0"
              fallbackIcon="verified_user"
            />
            <div className="flex flex-col">
              <span className="font-display text-title-lg text-light-primary leading-tight whitespace-nowrap">
                康健查核
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
                AI 樂齡健康守護
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="主要功能導覽（電腦版）" className="hidden lg:flex items-center gap-6">
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-2 py-2 font-label text-label-lg whitespace-nowrap shrink-0 border-b-2 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isActive
                      ? 'text-light-primary border-light-primary'
                      : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Audio Read-Aloud Action */}
          <button
            type="button"
            onClick={onToggleSpeak}
            aria-label={isSpeaking ? '停止語音朗讀' : '語音朗讀說明'}
            aria-pressed={isSpeaking}
            className={`inline-flex items-center justify-center gap-gutter-xs min-w-12 h-12 px-3 rounded-full border transition-colors duration-state-change ease-state-change shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
              isSpeaking
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container text-light-primary border-light-outline-variant hover:bg-light-secondary-container'
            }`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isSpeaking ? 'stop_circle' : 'volume_up'}
            </span>
            <span className="hidden sm:inline font-label text-label-md whitespace-nowrap">
              {isSpeaking ? '停止朗讀' : '語音說明'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md md:max-w-3xl lg:max-w-5xl mx-auto px-page-margin pt-gutter-xl pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-12 flex flex-col gap-gutter-xl">
        {children}
      </main>

      {/* Shared Bottom Navigation (Mobile & Tablet) */}
      <nav
        aria-label="主要功能導覽"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant pb-[env(safe-area-inset-bottom)]"
      >
        <div className="max-w-md md:max-w-3xl mx-auto grid grid-cols-4 h-[68px]">
          {MOBILE_BOTTOM_TABS.map((tab) => {
            const isActive = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'text-light-primary bg-light-secondary-container'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                <span
                  className="material-symbols-outlined text-headline-md"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  aria-hidden="true"
                >
                  {tab.icon}
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
