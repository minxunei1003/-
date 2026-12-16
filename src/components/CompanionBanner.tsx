import { useState } from 'react';
import { STITCH_IMAGES } from '../data/healthData';
import { ResilientImage } from './ResilientImage';

interface CompanionBannerProps {
  tips: string[];
}

export function CompanionBanner({ tips }: CompanionBannerProps) {
  const [tipIndex, setTipIndex] = useState(0);

  const handleCycle = () => {
    setTipIndex((prev) => (prev + 1) % tips.length);
  };

  return (
    <button
      type="button"
      onClick={handleCycle}
      className="w-full text-left rounded-lg bg-light-secondary-container border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md hover:bg-light-surface-variant active:scale-[0.99] transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
    >
      <ResilientImage
        src={STITCH_IMAGES.chibiMascot}
        alt="Q版健康小幫手"
        className="w-14 h-14 rounded-md object-cover border border-light-outline-variant shrink-0"
        fallbackIcon="face"
      />
      <div className="flex-1 flex flex-col gap-gutter-xs min-w-0">
        <span className="font-label text-label-sm text-light-primary">
          健康小幫手（點我換提醒）
        </span>
        <p className="font-body text-body-md text-light-on-secondary-container text-pretty">
          {tips[tipIndex]}
        </p>
      </div>
    </button>
  );
}
