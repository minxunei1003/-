import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { MED_TIPS, SAMPLE_MEDICATIONS, STITCH_IMAGES } from '../data/healthData';
import type { MedicationInfo } from '../types/health';
import { CompanionBanner } from './CompanionBanner';
import { ResilientImage } from './ResilientImage';

interface MedCheckScreenProps {
  onSpeakText: (text: string) => void;
}

export function MedCheckScreen({ onSpeakText }: MedCheckScreenProps) {
  const [query, setQuery] = useState('脈優錠 Norvasc 5mg');
  const [currentMed, setCurrentMed] = useState<MedicationInfo>(SAMPLE_MEDICATIONS[0]);
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  const findLocalMatch = (text: string): MedicationInfo | undefined => {
    const normalized = text.trim().toLowerCase();
    if (!normalized) return undefined;
    return SAMPLE_MEDICATIONS.find(
      (m) =>
        m.name.toLowerCase().includes(normalized) ||
        normalized.includes('脈優') ||
        (m.id === 'norvasc' && normalized.includes('norvasc')) ||
        (m.id === 'panadol' && (normalized.includes('普拿疼') || normalized.includes('acetaminophen'))) ||
        (m.id === 'glucophage' && (normalized.includes('庫魯化') || normalized.includes('glucophage') || normalized.includes('metformin'))) ||
        (m.id === 'crestor' && (normalized.includes('冠脂妥') || normalized.includes('crestor')))
    );
  };

  const runMedCheck = async (searchQuery: string, imageBase64?: string) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/check-medication', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: searchQuery.trim(),
          imageBase64,
        }),
      });

      const data = (await response.json()) as MedicationInfo & { error?: string };
      if (!response.ok) {
        setErrorMessage(data.error || '無法辨識藥品資訊，請再試一次。');
        return;
      }

      setCurrentMed({
        ...data,
        imageUrl: imageBase64 || findLocalMatch(data.name)?.imageUrl,
      });
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      setErrorMessage('網路連線異常，請稍後再試一次。');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTextSearch = async () => {
    if (!query.trim()) {
      setErrorMessage('請輸入藥品名稱或點擊下方常用藥範例。');
      return;
    }

    const localMatch = findLocalMatch(query);
    if (localMatch && !uploadedPhoto) {
      setErrorMessage(null);
      setCurrentMed(localMatch);
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    await runMedCheck(query, uploadedPhoto ?? undefined);
  };

  const handleSelectQuickMed = (med: MedicationInfo) => {
    setQuery(med.name);
    setUploadedPhoto(null);
    setErrorMessage(null);
    setCurrentMed(med);
    resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const dataUrl = reader.result;
        setUploadedPhoto(dataUrl);
        void runMedCheck(query, dataUrl);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSpeakMedication = () => {
    const speechBody = `${currentMed.name}。${currentMed.appearanceDescription}。建議用量：${currentMed.dosageTitle}，${currentMed.dosageDetail}。${currentMed.interactionWarningTitle}：${currentMed.interactionWarningDetail}。常見可能反應：${currentMed.sideEffects}`;
    onSpeakText(speechBody);
  };

  return (
    <>
      {/* Page Title */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          如何用藥查核區
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          字太小看不清楚嗎？直接拍下藥袋或輸入藥名，馬上告訴您怎麼吃最安全。
        </p>
      </section>

      {/* Interactive Q-Version Kid Companion */}
      <CompanionBanner tips={MED_TIPS} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Camera Scan Card + Search Input */}
        <section className="lg:col-span-5 flex flex-col gap-gutter-md">
          {/* Photo Scan Entry */}
          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <ResilientImage
                src={uploadedPhoto || STITCH_IMAGES.medGuidePouch}
                alt="藥袋與藥品辨識示意圖"
                className="w-24 h-16 object-cover rounded shrink-0 border border-light-outline-variant"
                fallbackIcon="medication"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  拍攝藥袋或藥盒
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                  AI 自動辨識藥名與每日劑量
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-14 px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.98] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-all duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                photo_camera
              </span>
              <span className="font-label text-label-lg">
                {isLoading ? '正在辨識藥袋中...' : '開啟相機拍藥袋辨識'}
              </span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </div>

          {/* Text Search Entry */}
          <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <label className="w-full flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                或直接輸入藥品名稱
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-gutter-md text-light-primary text-title-lg pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      void handleTextSearch();
                    }
                  }}
                  placeholder="例如：脈優、普拿疼、降血糖藥"
                  aria-describedby="med-search-hint"
                  className="w-full min-h-12 pl-12 pr-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline text-light-on-surface font-body text-body-lg placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary"
                />
              </div>
              <span id="med-search-hint" className="font-label text-label-sm text-light-on-surface-variant">
                支援中文商品名、英文學名或健保代碼
              </span>
            </label>

            {/* Quick Tap Common Medications */}
            <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
              {SAMPLE_MEDICATIONS.map((med) => (
                <button
                  key={med.id}
                  type="button"
                  onClick={() => handleSelectQuickMed(med)}
                  className={`min-h-10 px-3 py-1 rounded-full border font-label text-label-sm transition-colors ${
                    currentMed.name === med.name
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-secondary-container'
                  }`}
                >
                  {med.name.split(' ')[0]}
                </button>
              ))}
            </div>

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

            <button
              type="button"
              onClick={() => void handleTextSearch()}
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-gutter-xs w-full min-h-12 px-gutter-md rounded bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-variant active:scale-[0.98] disabled:opacity-60 transition-all duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                image_search
              </span>
              <span className="font-label text-label-lg">
                {isLoading ? '正在查詢藥品...' : '查核用藥並顯示藥品圖片'}
              </span>
            </button>
          </div>
        </section>

        {/* Medication Detail Card */}
        <section ref={resultRef} className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              用藥安全說明
            </h2>
            <button
              type="button"
              onClick={handleSpeakMedication}
              className="inline-flex items-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-variant transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                volume_up
              </span>
              <span className="font-label text-label-md whitespace-nowrap">語音唸給我聽</span>
            </button>
          </div>

          <article
            className={`rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md transition-opacity duration-surface-enter ease-surface-enter ${
              isLoading ? 'opacity-50' : 'opacity-100'
            }`}
          >
            <header className="flex items-start justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span
                  role="status"
                  className="self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-success-container text-light-on-success-container"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    verified
                  </span>
                  <span className="font-label text-label-md">{currentMed.categoryBadge}</span>
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface mt-gutter-xs">
                  {currentMed.name}
                </h3>
                <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  {currentMed.licenseNumber}
                </p>
              </div>
            </header>

            {/* Pill Appearance Image */}
            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
              {currentMed.imageUrl ? (
                <ResilientImage
                  src={currentMed.imageUrl}
                  alt={`${currentMed.name} 外觀對照圖`}
                  className="w-full h-44 object-cover"
                  fallbackIcon="medication"
                  fallbackLabel={currentMed.appearanceDescription}
                />
              ) : (
                <div className="w-full h-40 bg-gradient-to-br from-light-surface-container to-light-secondary-container/40 flex flex-col items-center justify-center gap-2 p-gutter-md">
                  <svg
                    width="96"
                    height="52"
                    viewBox="0 0 96 52"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      x="8"
                      y="8"
                      width="80"
                      height="36"
                      rx="18"
                      fill="#FFFFFF"
                      stroke="#115237"
                      strokeWidth="2.5"
                    />
                    <line
                      x1="48"
                      y1="10"
                      x2="48"
                      y2="42"
                      stroke="#BFC9C1"
                      strokeWidth="2"
                    />
                  </svg>
                  <span className="font-label text-label-md text-light-on-surface text-center">
                    {currentMed.appearanceDescription}
                  </span>
                </div>
              )}
              <div className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface">
                  {currentMed.appearanceDescription}
                </span>
                <span className="font-label text-label-sm text-light-primary shrink-0">
                  {currentMed.appearanceHint}
                </span>
              </div>
            </div>

            {/* Dosage & Timing */}
            <div className="rounded bg-light-surface-container-low p-gutter-md flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-headline-md text-light-primary shrink-0"
                aria-hidden="true"
              >
                schedule
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-light-on-surface">
                  {currentMed.dosageTitle}
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {currentMed.dosageDetail}
                </p>
              </div>
            </div>

            {/* Interaction Warning */}
            <div className="rounded bg-light-warning-container p-gutter-md flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-headline-md text-light-on-warning-container shrink-0"
                aria-hidden="true"
              >
                warning
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-light-on-warning-container">
                  {currentMed.interactionWarningTitle}
                </span>
                <p className="font-body text-body-md text-light-on-warning-container">
                  {currentMed.interactionWarningDetail}
                </p>
              </div>
            </div>

            {/* Common Side Effects */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface">常見可能反應</span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {currentMed.sideEffects}
              </p>
            </div>

            {/* Clinic Micro-Education & Safety Reminder */}
            <div className="rounded bg-light-secondary-container p-gutter-md flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-on-secondary-container shrink-0"
                aria-hidden="true"
              >
                stethoscope
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-secondary-container">
                  門診銜接提醒
                </span>
                <p className="font-body text-body-md text-light-on-secondary-container">
                  {currentMed.clinicReminder}
                </p>
              </div>
            </div>

            {/* Official Drug Database Reference Link */}
            <a
              href={currentMed.fdaUrl || 'https://info.fda.gov.tw/'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-gutter-sm min-h-12 px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant text-light-primary hover:bg-light-secondary-container transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-md">查看食藥署藥品許可證原文</span>
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </article>
        </section>
      </div>
    </>
  );
}
