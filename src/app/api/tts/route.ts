import { NextRequest, NextResponse } from 'next/server';

/**
 * Text-to-Speech API Route with ElevenLabs integration & fallback.
 * If ELEVENLABS_API_KEY is present, generates high-fidelity emotional Indic speech.
 * Voice models:
 * - eleven_multilingual_v2 provides natural human cadence, breathing, and genuine accent.
 */
export async function POST(req: NextRequest) {
  try {
    const { text, voiceId = 'nPczCjzI2devNBz1zQrb', modelId = 'eleven_multilingual_v2' } = await req.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;

    if (!apiKey) {
      // Return signal indicating client should use browser SpeechSynthesis or bundled field audio
      return NextResponse.json({
        fallback: true,
        message: 'No ELEVENLABS_API_KEY configured. Falling back to browser SpeechSynthesis.'
      });
    }

    // Call ElevenLabs TTS API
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
          stability: 0.5,
          similarity_boost: 0.8,
          style: 0.2,
          use_speaker_boost: true
        }
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('ElevenLabs TTS error:', err);
      return NextResponse.json({ fallback: true, error: err }, { status: response.status });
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
    return NextResponse.json({ fallback: true, error: error.message }, { status: 500 });
  }
}
