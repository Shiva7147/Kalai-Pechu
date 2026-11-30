import { NextRequest, NextResponse } from 'next/server';

/**
 * Text-to-Speech API Route with ElevenLabs integration & fallback.
 * Voice Persona: Elderly South Indian Master Weaver (Murugan Krishnamoorthy)
 * We select warm, seasoned, deep masculine voices in ElevenLabs (e.g., 'Clyde', 'Fin', or 'Antoni')
 * using eleven_multilingual_v2 to produce authentic aged Tamil timbre with realistic breath marks.
 */
export async function POST(req: NextRequest) {
  try {
    const { 
      text, 
      // '2EiwWnXFnvU5JabPnv8n' (Clyde - Deep, warm, elderly storyteller tone)
      // or 'ErXwobaYiN019PkySvjV' (Antoni - grounded, calm)
      voiceId = '2EiwWnXFnvU5JabPnv8n', 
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

    // Call ElevenLabs TTS API with aged artisanal voice parameters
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
          stability: 0.65, // Higher stability for deliberate elderly speech
          similarity_boost: 0.85,
          style: 0.35, // Natural warmth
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
