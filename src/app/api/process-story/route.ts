import { NextRequest, NextResponse } from 'next/server';
import { IntelligenceEngine } from '@/modules/intelligence-engine/IntelligenceEngine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { transcript, photos } = body;

    if (!transcript || typeof transcript !== 'string') {
      return NextResponse.json(
        { error: 'Spoken transcript is required' },
        { status: 400 }
      );
    }

    const product = await IntelligenceEngine.processStory(transcript, photos || []);

    return NextResponse.json({
      success: true,
      product,
    });
  } catch (error: unknown) {
    console.error('Error processing artisan voice story:', error);
    return NextResponse.json(
      { error: 'Internal server error processing audio story' },
      { status: 500 }
    );
  }
}
