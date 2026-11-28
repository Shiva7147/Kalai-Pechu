/**
 * Auditory Readback Engine ("What It Says Back").
 * Dual-Mode Engine:
 * 1. Cloud-grade Ultra-Natural Voice via ElevenLabs / Indic neural audio stream (/api/tts)
 * 2. Instant Zero-Latency Fallback via Web Speech Synthesis (with Indic regional voice selection ta-IN, hi-IN)
 */
export class AuditoryReadbackEngine {
  private static currentAudio: HTMLAudioElement | null = null;

  public static async speakConfirmation(
    text: string,
    onStart?: () => void,
    onEnd?: () => void
  ) {
    this.stop();

    try {
      if (onStart) onStart();

      // Attempt ElevenLabs / Neural TTS endpoint first
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          voiceId: '21m00Tcm4TlvDq8ikWAM', // Rachel / Multilingual
          modelId: 'eleven_multilingual_v2'
        })
      });

      if (res.ok && res.headers.get('content-type')?.includes('audio')) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        this.currentAudio = audio;

        audio.onended = () => {
          URL.revokeObjectURL(url);
          this.currentAudio = null;
          if (onEnd) onEnd();
        };

        audio.onerror = () => {
          URL.revokeObjectURL(url);
          this.currentAudio = null;
          this.fallbackSpeechSynthesis(text, onStart, onEnd);
        };

        await audio.play();
        return;
      }
    } catch {
      // Network or API failure fallback
    }

    // High-fidelity fallback to regional speech synthesis
    this.fallbackSpeechSynthesis(text, onStart, onEnd);
  }

  private static fallbackSpeechSynthesis(
    text: string,
    onStart?: () => void,
    onEnd?: () => void
  ) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92; // Deliberate, warm, respectful cadence
    utterance.pitch = 1.0;

    // Detect language intent for regional accents
    const isTamil = /anna|saree|pattu|velai|thari|ketuten|vanakkam|romba/i.test(text);
    const isHindi = /bhai|rupai|kaam|vivaran|khatam|namaste/i.test(text);

    const voices = window.speechSynthesis.getVoices();
    let preferredVoice = null;

    if (isTamil) {
      preferredVoice = voices.find(v => v.lang.startsWith('ta') || v.lang === 'ta_IN' || v.lang === 'ta-IN');
    } else if (isHindi) {
      preferredVoice = voices.find(v => v.lang.startsWith('hi') || v.lang === 'hi_IN' || v.lang === 'hi-IN');
    }

    if (!preferredVoice) {
      preferredVoice = voices.find(v => v.lang === 'en-IN' || v.name.includes('India') || v.lang.startsWith('en'));
    }

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    if (onStart) utterance.onstart = onStart;
    if (onEnd) utterance.onend = onEnd;
    utterance.onerror = () => {
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
  }

  public static stop() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}
