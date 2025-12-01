import OpenAI from 'openai';
import { SYSTEM_PROMPT, buildSynthesisPrompt } from './prompts';
import { SynthesisRequest, Value } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function synthesizeValues(input: SynthesisRequest): Promise<Value[]> {
  const prompt = buildSynthesisPrompt(input);
  
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: prompt },
    ],
    temperature: 0.7,
    max_tokens: 2000,
    response_format: { type: 'json_object' },
  });
  
  const response = JSON.parse(completion.choices[0].message.content || '{}');
  
  if (!response.values || !Array.isArray(response.values)) {
    throw new Error('Invalid AI response structure');
  }
  
  return response.values;
}
