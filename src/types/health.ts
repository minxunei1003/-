export type ScreenId = 'home' | 'paste' | 'med' | 'pro' | 'share';

export type VerificationStatus = 'verified' | 'uncertain' | 'false';

export interface EvidenceSource {
  title: string;
  url: string;
}

export interface RumorCheckResult {
  status: VerificationStatus;
  statusLabel: string;
  headline: string;
  summary: string;
  riskAdvice: string;
  shareGreeting: string;
  sources: EvidenceSource[];
}

export interface MedicationInfo {
  id?: string;
  categoryBadge: string;
  name: string;
  licenseNumber: string;
  appearanceDescription: string;
  appearanceHint: string;
  imageUrl?: string;
  dosageTitle: string;
  dosageDetail: string;
  interactionWarningTitle: string;
  interactionWarningDetail: string;
  sideEffects: string;
  clinicReminder: string;
  fdaUrl: string;
}

export interface MythItem {
  id: string;
  badgeLabel: string;
  title: string;
  body: string;
  source: string;
  url: string;
  shareTitle: string;
  shareBody: string;
}

export interface OfficialWebsite {
  id: string;
  name: string;
  domain: string;
  url: string;
  icon: string;
}

export interface VerifiedTopic {
  id: string;
  category: 'chronic' | 'cancer' | 'medication';
  categoryLabel: string;
  badgeLabel: string;
  title: string;
  body: string;
  sourceLabel: string;
  sourceUrl: string;
  shareTitle: string;
}

export interface ShareDraft {
  title: string;
  body: string;
  badgeText?: string;
  theme?: 'beige' | 'green' | 'white';
}
