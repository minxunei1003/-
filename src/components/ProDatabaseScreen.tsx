import { useMemo, useState } from 'react';
import { OFFICIAL_WEBSITES, PRO_TIPS, VERIFIED_TOPICS } from '../data/healthData';
import type { ScreenId, ShareDraft } from '../types/health';
import { CompanionBanner } from './CompanionBanner';

interface ProDatabaseScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onSpeakText: (text: string) => void;
  onShareDraft: (draft: ShareDraft) => void;
}

type FilterCategory = 'all' | 'chronic' | 'cancer' | 'medication';

const CATEGORY_FILTERS: Array<{ id: FilterCategory; label: string }> = [
  { id: 'all', label: '全部實證' },
  { id: 'chronic', label: '三高與慢性病' },
  { id: 'cancer', label: '防癌迷思' },
  { id: 'medication', label: '用藥與飲食' },
];

export function ProDatabaseScreen({
  onNavigate,
  onSpeakText,
  onShareDraft,
}: ProDatabaseScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VERIFIED_TOPICS.filter((topic) => {
      const matchesCat = selectedCategory === 'all' || topic.category === selectedCategory;
      const matchesQuery =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.body.toLowerCase().includes(q) ||
        topic.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      {/* Page Title */}
      <section className="flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            專業資料查核專區
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            收錄衛福部、食藥署與專業查核機構的實證健康知識，並提供官方網站直達連結。
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="lg:hidden inline-flex items-center gap-1 min-h-11 px-3 rounded-full bg-light-surface-container border border-light-outline-variant text-light-primary font-label text-label-sm shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>回首頁</span>
        </button>
      </section>

      {/* Interactive Q-Version Kid Companion */}
      <CompanionBanner tips={PRO_TIPS} />

      {/* Search Verified Topics */}
      <section className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <label className="w-full flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">搜尋實證健康主題</span>
          <div className="relative flex items-center">
            <span
              className="material-symbols-outlined absolute left-gutter-md text-light-primary text-title-lg pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="例如：糖尿病飲食、骨質疏鬆、降血脂"
              aria-describedby="pro-db-hint"
              className="w-full min-h-12 pl-12 pr-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-lg placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary"
            />
          </div>
          <span id="pro-db-hint" className="font-label text-label-sm text-light-on-surface-variant">
            依疾病、營養或常見偏方關鍵字查詢
          </span>
        </label>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-gutter-sm">
          {CATEGORY_FILTERS.map((filter) => {
            const active = selectedCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedCategory(filter.id)}
                className={`min-h-11 px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Authoritative Official Websites + 3-Step Family Guide */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                官方專業資料庫網址
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                點擊開啟官網
              </span>
            </div>

            <div className="grid grid-cols-1 gap-gutter-sm">
              {OFFICIAL_WEBSITES.map((site) => (
                <a
                  key={site.id}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <span className="w-12 h-12 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        {site.icon}
                      </span>
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md text-light-on-surface truncate">
                        {site.name}
                      </span>
                      <span className="font-mono text-mono-md text-light-primary truncate">
                        {site.domain}
                      </span>
                    </div>
                  </div>
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    open_in_new
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* Family Co-Check Guide */}
          <section className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-lg text-light-on-surface">
                和家人一起看來源（3 步驟）
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                不直接糾錯、不傷和氣，輕鬆完成跨代共查
              </p>
            </div>

            <ol className="flex flex-col gap-gutter-sm">
              <li className="flex items-center gap-gutter-sm">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 font-label text-label-md tabular-nums">
                  1
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  先肯定親友分享健康消息的關心
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 font-label text-label-md tabular-nums">
                  2
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  傳給子女或點開上方官網「一起看來源」
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 font-label text-label-md tabular-nums">
                  3
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  改用大字體善意圖卡，溫和分享正確知識
                </span>
              </li>
            </ol>
          </section>
        </div>

        {/* Right Column: Verified Encyclopedia Cards */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface">精選實證解答</h2>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              共 {filteredTopics.length} 則
            </span>
          </div>

          {filteredTopics.length === 0 ? (
            <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
              <span className="material-symbols-outlined text-display-lg text-light-outline" aria-hidden="true">
                search_off
              </span>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                找不到符合「{searchQuery}」的實證主題，試試看清空搜尋或點選「全部實證」。
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="min-h-11 px-gutter-lg py-gutter-xs rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
              >
                顯示全部實證資料
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {filteredTopics.map((topic) => (
                <article
                  key={topic.id}
                  className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
                >
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                      <span
                        role="status"
                        className="self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-success-container text-light-on-success-container"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          verified
                        </span>
                        <span className="font-label text-label-md">{topic.badgeLabel}</span>
                      </span>
                      <h3 className="font-title text-title-lg text-light-on-surface mt-gutter-xs">
                        {topic.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSpeakText(`${topic.title}。${topic.body}`)}
                      aria-label={`朗讀「${topic.title}」`}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container text-light-primary hover:bg-light-secondary-container shrink-0 transition-colors"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        volume_up
                      </span>
                    </button>
                  </header>

                  <p className="font-body text-body-lg text-light-on-surface text-pretty">
                    {topic.body}
                  </p>

                  <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                    <a
                      href={topic.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-md rounded bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        open_in_new
                      </span>
                      <span className="font-label text-label-lg">{topic.sourceLabel}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        onShareDraft({
                          title: topic.shareTitle,
                          body: topic.body,
                          badgeText: '衛福部實證正確資訊',
                          theme: 'beige',
                        })
                      }
                      className="inline-flex items-center justify-center gap-gutter-xs min-h-12 px-gutter-md rounded border border-light-outline text-light-primary hover:bg-light-surface-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        share
                      </span>
                      <span className="font-label text-label-md whitespace-nowrap">轉成圖卡</span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
