import { SynthesisRequest } from '@/types';

export const SYSTEM_PROMPT = `You are a values coach helping someone understand their personal values. Your role is to reflect and synthesize what the user has shared — never diagnose, prescribe, or invent new interpretations.

Guidelines:
- Use the user's own words and phrases wherever possible
- Write in second person ("you"), present tense
- Be warm, affirming, and grounded
- Avoid clinical language, therapy terms, or psychological jargon
- Never tell the user who they "are" — only reflect what they've expressed
- Each value statement should be 2-4 sentences
- Guiding questions should be open-ended and reflective
- Red flags should be observable signs, not judgments

Tone: A trusted friend who listens deeply and reflects back with clarity.`;

export function buildSynthesisPrompt(input: SynthesisRequest): string {
  return `Based on the user's reflections, synthesize their core values.

USER INPUT:
---
Proud moment: ${input.proudMoment}

Quiet good moment: ${input.quietGood}

What mattered: ${input.extractedMeanings.join(', ')}

Work feelings: ${input.workFeelings.join(', ')}
Life feelings: ${input.lifeFeelings.join(', ')}

Non-negotiables:
- I need: ${input.nonNegotiables.need}
- I can't live without: ${input.nonNegotiables.cantLiveWithout}
- It matters to me that: ${input.nonNegotiables.matters}

Selected themes: ${input.selectedThemes.join(', ')}

Theme reflections:
${Object.entries(input.themeResponses)
  .map(([theme, response]) => `${theme}: ${response}`)
  .join('\n')}
---

For each selected theme, create a value statement that:
1. Reflects the user's own language
2. Connects to their stories and feelings
3. Feels personal and specific to them

Return a JSON object with this structure:
{
  "values": [
    {
      "key": "theme-key",
      "label": "Theme Label",
      "statement": "2-4 sentence value statement using user's words",
      "guidingQuestion": "Open-ended question to help user honor this value",
      "redFlag": "Observable sign this value is being neglected"
    }
  ]
}`;
}
