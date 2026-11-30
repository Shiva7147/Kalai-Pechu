import { NextRequest, NextResponse } from 'next/server';

/**
 * Text-to-Speech API Route with ElevenLabs integration & fallback.
 * Uses official Premade Voice ID 'JBFqnCBsd6RMkjVDRZzb' (George - warm, deep, seasoned masculine tone).
 * Compatible with ALL ElevenLabs plans including free tier.
 * Model 'eleven_multilingual_v2' natively speaks Tamil, Hindi, and Indian English with authentic cadence.
 */
export async function POST(req: NextRequest) {
  try {
    const { 
      text, 
      voiceId = 'JBFqnCBsd6RMkjVDRZzb', // Premade George (Elderly/Seasoned masculine storyteller, works on all plans)
      modelId = 'eleven_multilingual_v2' 
    } = await req.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        fallback: true,
        message: 'No ELEVENLABS_API_KEY configured. Falling back to browser SpeechSynthesis.'
      });
    }

    // Call ElevenLabs TTS API with premade voice available to all accounts
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': apiKey
      },
      body: JSON.stringify({
        text,
        model_id: modelId,
        voice_settings: {
          stability: 0.55,
          similarity_boost: 0.80,
          style: 0.30,
          use_speaker_boost: true
        }
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.warn('ElevenLabs API response, falling back gracefully:', err);
      return NextResponse.json({ fallback: true, error: err }, { status: 200 });
    }

    const audioBuffer = await response.arrayBuffer();

    return new Response(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  } catch (error: any) {
    console.error('TTS Route Exception:', error);
    return NextResponse.json({ fallback: true, error: error.message }, { status: 200 });
  }
}
