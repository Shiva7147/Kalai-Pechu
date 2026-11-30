import { NextRequest, NextResponse } from 'next/server';

/**
 * Text-to-Speech API Route with ElevenLabs integration & fallback.
 * If ELEVENLABS_API_KEY is present and has text_to_speech permission, generates neural audio.
 * If permission fails or key is missing, provides an instant fallback signal to client-side Indic voice synthesis.
 */
export async function POST(req: NextRequest) {
  try {
    const { text, voiceId = '21m00Tcm4TlvDq8ikWAM', modelId = 'eleven_multilingual_v2' } = await req.json();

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
      console.warn('ElevenLabs API permission/quota notice, falling back to Indic synthesis:', err);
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
