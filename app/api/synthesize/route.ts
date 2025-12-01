import { NextRequest, NextResponse } from 'next/server';
import { synthesizeValues } from '@/lib/ai/openai';
import { checkSafety } from '@/lib/ai/safety';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Safety check
    const safetyCheck = checkSafety(body);
    if (!safetyCheck.safe) {
      return NextResponse.json(
        { error: 'Please revise your input', details: safetyCheck.reason },
        { status: 400 }
      );
    }
    
    // Call AI
    const values = await synthesizeValues(body);
    
    return NextResponse.json({ values });
  } catch (error) {
    console.error('Synthesis error:', error);
    return NextResponse.json(
      { error: 'Failed to synthesize values' },
      { status: 500 }
    );
  }
}
