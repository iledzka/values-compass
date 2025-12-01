export interface Value {
  key: string;
  label: string;
  statement: string;
  guidingQuestion: string;
  redFlag: string;
}

export interface AppState {
  proudMoment: string;
  quietGood: string;
  extractedMeanings: string[];
  workFeelings: string[];
  lifeFeelings: string[];
  nonNegotiables: {
    need: string;
    cantLiveWithout: string;
    matters: string;
  };
  selectedThemes: string[];
  themeResponses: Record<string, string>;
  synthesizedValues: Value[];
}

export interface SynthesisRequest {
  proudMoment: string;
  quietGood: string;
  extractedMeanings: string[];
  workFeelings: string[];
  lifeFeelings: string[];
  nonNegotiables: {
    need: string;
    cantLiveWithout: string;
    matters: string;
  };
  selectedThemes: string[];
  themeResponses: Record<string, string>;
}

export interface SynthesisResponse {
  values: Value[];
}

export const THEMES = [
  { key: 'growth-mastery', label: 'Growth & Mastery', description: 'Learning, improving, and developing skills' },
  { key: 'freedom-flexibility', label: 'Freedom & Flexibility', description: 'Autonomy and choice in how you live' },
  { key: 'beauty-aesthetics', label: 'Beauty & Aesthetics', description: 'Surrounding yourself with beauty' },
  { key: 'security-stability', label: 'Security & Stability', description: 'Predictability and safety' },
  { key: 'connection-love', label: 'Connection & Love', description: 'Deep relationships and belonging' },
  { key: 'health-physicality', label: 'Health & Physicality', description: 'Physical wellbeing and vitality' },
  { key: 'comfort', label: 'Comfort', description: 'Ease and relaxation' },
  { key: 'adventure', label: 'Adventure', description: 'Novelty and exploration' },
  { key: 'authenticity', label: 'Authenticity', description: 'Being true to yourself' },
  { key: 'meaning-contribution', label: 'Meaning & Contribution', description: 'Making a positive impact' },
] as const;

export const EXTRACTED_MEANINGS = [
  'Connection with others',
  'Solving a problem',
  'Creating something',
  'Helping someone',
  'Learning something new',
  'Being recognized',
  'Feeling free',
  'Being in nature',
  'Physical sensation',
  'Quiet time alone',
  'Making a choice',
  'Overcoming difficulty',
] as const;

export const WORK_FEELINGS = [
  'Accomplished',
  'Creative',
  'Useful',
  'Challenged',
  'Recognized',
  'Independent',
  'Connected',
  'In flow',
  'Purposeful',
] as const;

export const LIFE_FEELINGS = [
  'Peaceful',
  'Loved',
  'Free',
  'Energized',
  'Safe',
  'Inspired',
  'Grounded',
  'Joyful',
  'Authentic',
] as const;
