
export type Platform = 'Instagram' | 'Facebook' | 'Website' | 'Twitter' | 'LinkedIn';
export type Tone = 'Professional' | 'Emotional' | 'Fun' | 'Urgent' | 'Minimalist';

export interface AdInputs {
  productName: string;
  targetAudience: string;
  platform: Platform;
  tone: Tone;
}

export interface GeneratedAd {
  content: string;
  timestamp: number;
}
