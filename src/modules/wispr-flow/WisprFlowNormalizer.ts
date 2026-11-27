/**
 * High-Resilience Wispr Flow & Indic Code-Switching Speech Normalizer.
 * 
 * Supports:
 * 1. Indic Code-Switching & Colloquial Hesitation Stripping (Tamil, Telugu, Bengali, Hindi, Hinglish, Tanglish)
 * 2. Spoken Indic Number Words to Numeric Digits conversion ("naalu naal" -> 4 days, "saat din" -> 7 days, "teen din" -> 3 days)
 * 3. Spoken Indic Currency Word Normalization ("naalu aayirathu ainnooru" -> 4500, "chaar hazaar paanch sau" -> 4500)
 * 4. Missing Parameter Detection (flags when price or material is omitted to trigger audible voice nudge)
 */
export class WisprFlowNormalizer {
  // Comprehensive hesitation and filler markers across Indian languages
  private static HESITATION_REGEX = /\b(andha|idhu vandhu|matlab|paatha|thambi|machan|arre|yaani|basically|actually|umm+|ahem|you know|bolte|mane|arrey|kya bolte|chudandi)\b/gi;

  // Language lexicon dictionaries
  private static LANG_LEXICON: Record<string, string[]> = {
    ta: ['pattu', 'thari', 'rupai', 'potrukka', 'saree', 'design', 'naalu', 'idhu', 'neyya', 'aachu', 'velai', 'kaalathu', 'seri', 'vanakkam'],
    hi: ['hath', 'bunkar', 'rupaye', 'kaam', 'banaya', 'sundar', 'yeh', 'chanderi', 'banarasi', 'din', 'kimat', 'karigar', 'namaste'],
    te: ['chethula', 'maggam', 'cheera', 'rupāyalu', 'roojulu', 'chesamu', 'namaskaram', 'dhara'],
    bn: ['tant', 'shari', 'gramer', 'taka', 'legeche', 'banate', 'dam', 'nomoshkar', 'hater'],
  };

  // Indic Spoken Numbers Dictionary
  private static SPONKEN_NUMBERS: Record<string, number> = {
    // Tamil
    'onnu': 1, 'oru': 1, 'rendu': 2, 'moonu': 3, 'naalu': 4, 'anju': 5, 'aaru': 6, 'eezhu': 7, 'ettu': 8, 'ombadhu': 9, 'pathu': 10,
    // Hindi
    'ek': 1, 'do': 2, 'teen': 3, 'chaar': 4, 'paanch': 5, 'chhah': 6, 'saat': 7, 'aath': 8, 'nau': 9, 'das': 10,
    // Telugu
    'okati': 1, 'rendu_te': 2, 'moodu': 3, 'naalugu': 4, 'aidu': 5,
    // Bengali
    'ek_bn': 1, 'dui': 2, 'tin': 3, 'char': 4, 'panch': 5, 'chhoy': 6, 'shat': 7
  };

  public static cleanTranscript(rawTranscript: string): string {
    if (!rawTranscript) return '';
    let cleaned = rawTranscript.replace(this.HESITATION_REGEX, ' ');
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
    return cleaned;
  }

  public static extractImplicitLanguage(text: string): 'ta' | 'hi' | 'te' | 'bn' | 'en' {
    const lower = text.toLowerCase();
    const scores: Record<string, number> = { ta: 0, hi: 0, te: 0, bn: 0 };

    for (const [lang, words] of Object.entries(this.LANG_LEXICON)) {
      for (const w of words) {
        if (lower.includes(w)) {
          scores[lang] += 1;
        }
      }
    }

    let topLang: 'ta' | 'hi' | 'te' | 'bn' | 'en' = 'en';
    let maxScore = 0;

    for (const [lang, score] of Object.entries(scores)) {
      if (score > maxScore) {
        maxScore = score;
        topLang = lang as any;
      }
    }

    return topLang;
  }

  /**
   * Extracts days of manual production from spoken numbers or direct digits
   */
  public static extractProductionDays(text: string): number {
    const lower = text.toLowerCase();

    // Check direct digits like "4 days", "4 naal", "7 din"
    const digitMatch = lower.match(/(\d+)\s*(days?|naal|din|roojulu|legeche)/i);
    if (digitMatch) {
      return parseInt(digitMatch[1], 10);
    }

    // Check spoken words e.g. "naalu naal", "saat din", "teen din"
    for (const [word, num] of Object.entries(this.SPONKEN_NUMBERS)) {
      const pattern = new RegExp(`\\b${word}\\b\\s*(naal|days?|din|roojulu|legeche)?`, 'i');
      if (pattern.test(lower)) {
        return num;
      }
    }

    return 3; // sensible craft default if not identified
  }

  /**
   * Extracts price in INR from spoken words or numbers
   */
  public static extractPriceINR(text: string): { amount: number; isEstimated: boolean } {
    const lower = text.toLowerCase();

    // 1. Direct digits followed or preceded by currency words e.g. "4500", "4,500 rupai", "₹6500"
    const directDigit = lower.match(/(?:(?:rs\.?|inr|₹|velai|kimat|dam|rupai|rupaye|taka)\s*)?(\d[\d,]*\d|\d+)(?:\s*(?:rupai|rupaye|rupees|inr|taka))?/i);
    if (directDigit && directDigit[1]) {
      const parsed = parseInt(directDigit[1].replace(/,/g, ''), 10);
      if (parsed >= 100) {
        return { amount: parsed, isEstimated: false };
      }
    }

    // 2. Spoken Indic currency combos (e.g. "naalu aayirathu ainnooru" = 4500, "chaar hazaar" = 4000)
    let spokenTotal = 0;
    if (lower.includes('aayiram') || lower.includes('aayirathu') || lower.includes('hazaar') || lower.includes('hajar')) {
      if (lower.includes('naalu') || lower.includes('chaar') || lower.includes('char')) spokenTotal += 4000;
      else if (lower.includes('moonu') || lower.includes('teen') || lower.includes('tin')) spokenTotal += 3000;
      else if (lower.includes('rendu') || lower.includes('do') || lower.includes('dui')) spokenTotal += 2000;
      else if (lower.includes('anju') || lower.includes('paanch') || lower.includes('panch')) spokenTotal += 5000;
      else if (lower.includes('aaru') || lower.includes('chhah')) spokenTotal += 6000;
      else spokenTotal += 1000;

      if (lower.includes('ainnooru') || lower.includes('paanch sau') || lower.includes('pansho')) {
        spokenTotal += 500;
      }
      return { amount: spokenTotal, isEstimated: false };
    }

    // 3. Fallback: flag as estimated so UI can audibly nudge the artisan
    return { amount: 3500, isEstimated: true };
  }

  /**
   * Detects missing parameters and generates an audible clarification question
   * in the artisan's exact regional dialect.
   */
  public static detectMissingParameters(text: string, lang: 'ta' | 'hi' | 'te' | 'bn' | 'en'): {
    missingPrice: boolean;
    missingMaterial: boolean;
    nudgeScript: string | null;
  } {
    const { isEstimated } = this.extractPriceINR(text);
    const lower = text.toLowerCase();
    const hasMaterial = lower.includes('silk') || lower.includes('pattu') || lower.includes('cotton') || lower.includes('brass') || lower.includes('terracotta') || lower.includes('clay') || lower.includes('mitti') || lower.includes('zari') || lower.includes('bronze');

    let nudgeScript: string | null = null;

    if (isEstimated) {
      if (lang === 'ta') nudgeScript = "Anna, unga velai sollala. Ethana rupai nu sollunga?";
      else if (lang === 'hi') nudgeScript = "Bhaiya, aapne kimat nahi batayi. Kitne rupaye rakhna hai?";
      else if (lang === 'bn') nudgeScript = "Dada, apni dam bolen ni. Koto taka rakhbo?";
      else nudgeScript = "Anna, you did not mention your price. How many rupees should we set for buyers?";
    }

    return {
      missingPrice: isEstimated,
      missingMaterial: !hasMaterial,
      nudgeScript
    };
  }
}
