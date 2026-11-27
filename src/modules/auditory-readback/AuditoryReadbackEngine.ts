/**
 * Auditory Readback Engine ("What It Says Back").
 * Uses browser Web Speech Synthesis with Indic regional voice matchers (ta-IN, hi-IN, en-IN)
 * and fallback audio synthesis to reassure low-literacy artisans.
 */
export class AuditoryReadbackEngine {
  public static speakConfirmation(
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
    utterance.rate = 0.95; // slightly slower cadence for clarity
    utterance.pitch = 1.0;

    // Detect language intent
    const isTamil = /anna|saree|pattu|velai|thari|ketuten/i.test(text);
    const isHindi = /bhai|rupai|kaam|vivaran|khatam/i.test(text);

    const voices = window.speechSynthesis.getVoices();
    let preferredVoice = null;

    if (isTamil) {
      preferredVoice = voices.find(v => v.lang.startsWith('ta') || v.lang.includes('IN'));
    } else if (isHindi) {
      preferredVoice = voices.find(v => v.lang.startsWith('hi') || v.lang.includes('IN'));
    } else {
      preferredVoice = voices.find(v => v.lang === 'en-IN' || v.lang.startsWith('en'));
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
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}
