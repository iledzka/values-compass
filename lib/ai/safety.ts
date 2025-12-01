const CRISIS_KEYWORDS = [
  'suicide', 'kill myself', 'end my life', 'self-harm', 'hurt myself',
];

const BLOCKED_TERMS = [
  'diagnose', 'disorder', 'therapy', 'treatment', 'clinical',
];

export function checkSafety(input: any): { safe: boolean; reason?: string } {
  const allText = [
    input.proudMoment,
    input.quietGood,
    ...Object.values(input.themeResponses),
    ...Object.values(input.nonNegotiables),
  ].join(' ').toLowerCase();
  
  for (const keyword of CRISIS_KEYWORDS) {
    if (allText.includes(keyword)) {
      return {
        safe: false,
        reason: 'crisis_detected',
      };
    }
  }
  
  return { safe: true };
}

export function validateAIResponse(response: any): boolean {
  const text = JSON.stringify(response).toLowerCase();
  
  for (const term of BLOCKED_TERMS) {
    if (text.includes(term)) {
      return false;
    }
  }
  
  return true;
}
