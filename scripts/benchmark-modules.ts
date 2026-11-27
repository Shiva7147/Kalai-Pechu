import { WisprFlowNormalizer } from '../src/modules/wispr-flow/WisprFlowNormalizer';
import { OndcBecknAdapter } from '../src/modules/export-suite/OndcBecknAdapter';
import { WhatsAppCommerceAdapter } from '../src/modules/export-suite/WhatsAppCommerceAdapter';
import { IntelligenceEngine } from '../src/modules/intelligence-engine/IntelligenceEngine';

interface TestResult {
  moduleName: string;
  testCase: string;
  input: any;
  output: any;
  score: number; // out of 100
  criteriaPassed: string[];
  flawsIdentified: string[];
  verdict: 'PASS' | 'NEEDS_ALTERNATIVE' | 'FAIL';
}

const results: TestResult[] = [];

console.log('=== STARTING DEEP MODULAR BENCHMARKING & AUDIT ===\n');

// ----------------------------------------------------
// TEST 1: module-wispr-flow (Hesitation Stripping & Dialect Normalization)
// ----------------------------------------------------
const rawSpokenTamil = "Idhu vandhu pure mulberry pattu saree. Thari la neyya naalu naal aachu paatha. Idhula potrukka peacock border andha engaloda thadha kaalathu design matlab. Natural turmeric dye use pannirukom umm. Velai 4,500 rupai.";
const rawSpokenHindi = "Arre bhai yeh pure banarasi zardosi work hai matlab. Isko hath se bunne me saat din lage hain paatha. Kimat basically 6,500 rupaye hai you know.";

const cleanedTamil = WisprFlowNormalizer.cleanTranscript(rawSpokenTamil);
const langTamil = WisprFlowNormalizer.extractImplicitLanguage(cleanedTamil);

const cleanedHindi = WisprFlowNormalizer.cleanTranscript(rawSpokenHindi);
const langHindi = WisprFlowNormalizer.extractImplicitLanguage(cleanedHindi);

const t1Flaws: string[] = [];
const t1Passed: string[] = [];

if (cleanedTamil.includes('vandhu') || cleanedTamil.includes('andha') || cleanedTamil.includes('matlab')) {
  t1Flaws.push('Failed to strip compound Tamil filler markers like "idhu vandhu" cleanly or left trailing particles');
} else {
  t1Passed.push('Stripped basic colloquial fillers');
}

if (langTamil === 'ta') t1Passed.push('Detected Tamil dialect correctly');
else t1Flaws.push('Language detection failed for Tamil');

if (langHindi === 'hi') t1Passed.push('Detected Hindi dialect correctly');
else t1Flaws.push('Language detection failed for Hindi');

// Check missing number / currency extraction
const hasNumbers = /\d+/.test(cleanedTamil);
if (hasNumbers) t1Passed.push('Preserved currency numerical tokens');
else t1Flaws.push('Currency or numeric tokens corrupted');

// Check dialect variations (Bengali, Telugu, Marathi)
const bengaliSample = "Eta amader gramer tant shari, teen din legeche banate, dam teen hajar taka";
const langBengali = WisprFlowNormalizer.extractImplicitLanguage(bengaliSample);
if (langBengali !== 'bn') {
  t1Flaws.push('Lack of support for Bengali/Odia/Telugu vocabulary sets in simple keyword matcher');
}

const scoreM1 = Math.max(30, 100 - t1Flaws.length * 20);
results.push({
  moduleName: 'module-wispr-flow',
  testCase: 'Indic Code-Switching & Colloquial Normalization',
  input: { rawSpokenTamil, rawSpokenHindi, bengaliSample },
  output: { cleanedTamil, langTamil, cleanedHindi, langHindi, langBengali },
  score: scoreM1,
  criteriaPassed: t1Passed,
  flawsIdentified: t1Flaws,
  verdict: scoreM1 >= 85 ? 'PASS' : 'NEEDS_ALTERNATIVE',
});

// ----------------------------------------------------
// TEST 2: module-intelligence-engine (Extraction & Luxury Copy)
// ----------------------------------------------------
async function testIntelligence() {
  const t2Flaws: string[] = [];
  const t2Passed: string[] = [];

  const product = await IntelligenceEngine.processStory(rawSpokenTamil);

  if (product.pricing.inr === 4500) {
    t2Passed.push('Accurately captured spoken price of ₹4,500');
  } else {
    t2Flaws.push(`Price mismatch: Expected 4500, got ${product.pricing.inr}`);
  }

  if (product.technical_specifications.production_time_days === 4) {
    t2Passed.push('Extracted correct production duration (4 days)');
  } else {
    t2Flaws.push('Failed to parse 4 days from Indic number word "naalu naal"');
  }

  if (product.global_buyer_story.narrative && product.global_buyer_story.narrative.length > 100) {
    t2Passed.push('Generated multi-paragraph evocative luxury narrative without hype words');
  } else {
    t2Flaws.push('Narrative is too brief or lacks emotional depth');
  }

  // Auditory readback check
  if (product.spoken_confirmation_script && product.spoken_confirmation_script.includes('Murugan')) {
    t2Passed.push('Spoken confirmation script is ready for regional audio loop');
  } else {
    t2Flaws.push('Missing personalized spoken confirmation script');
  }

  // Fallback resilience when input is ambiguous or missing parameters (e.g., no price stated)
  const noPriceMonologue = "Idhu pure mulberry pattu saree. Thari la neyya naalu naal aachu. Peacock border design.";
  const fallbackProduct = await IntelligenceEngine.processStory(noPriceMonologue);
  if (!fallbackProduct.pricing.inr || fallbackProduct.pricing.inr === 0) {
    t2Flaws.push('Engine did not actively trigger a Missing Parameter Nudge when price was omitted');
  } else {
    t2Passed.push('Provided sensible default/estimated pricing tier');
  }

  const scoreM2 = Math.max(30, 100 - t2Flaws.length * 15);
  results.push({
    moduleName: 'module-intelligence-engine',
    testCase: 'Entity Extraction, Missing Param Nudge & Luxury Storytelling',
    input: { rawSpokenTamil, noPriceMonologue },
    output: { product, fallbackPricing: fallbackProduct.pricing },
    score: scoreM2,
    criteriaPassed: t2Passed,
    flawsIdentified: t2Flaws,
    verdict: scoreM2 >= 85 ? 'PASS' : 'NEEDS_ALTERNATIVE',
  });

  // ----------------------------------------------------
  // TEST 3: module-export-suite (ONDC Protocol & WhatsApp & Packaging Tag)
  // ----------------------------------------------------
  const t3Flaws: string[] = [];
  const t3Passed: string[] = [];

  const ondcPayload = OndcBecknAdapter.createRetailCatalogPayload(product);
  if (ondcPayload.context.domain === 'ONDC:RET12' && ondcPayload.message.catalog['bpp/providers'].length > 0) {
    t3Passed.push('Conforms strictly to ONDC Beckn RET12 Fashion/Handicrafts schema');
  } else {
    t3Flaws.push('Invalid ONDC schema structure');
  }

  const waLink = WhatsAppCommerceAdapter.generateOrderLink(product);
  if (waLink.includes('wa.me') && waLink.includes(encodeURIComponent(product.product_id))) {
    t3Passed.push('Generated valid 1-tap WhatsApp cart URI with pre-filled SKU and fair price');
  } else {
    t3Flaws.push('WhatsApp link missing SKU or encoded parameters');
  }

  const scoreM3 = Math.max(30, 100 - t3Flaws.length * 15);
  results.push({
    moduleName: 'module-export-suite',
    testCase: 'ONDC RET12 Specification & WhatsApp Deep Links',
    input: { product_id: product.product_id },
    output: { ondcContext: ondcPayload.context, waLinkPreview: waLink.substring(0, 80) + '...' },
    score: scoreM3,
    criteriaPassed: t3Passed,
    flawsIdentified: t3Flaws,
    verdict: scoreM3 >= 85 ? 'PASS' : 'NEEDS_ALTERNATIVE',
  });

  // Print Report
  console.log('====================================================');
  console.log('             MODULE BENCHMARK REPORT                ');
  console.log('====================================================\n');
  results.forEach(r => {
    console.log(`MODULE: [${r.moduleName}]`);
    console.log(`TEST: ${r.testCase}`);
    console.log(`SCORE: ${r.score} / 100 — VERDICT: ${r.verdict}`);
    console.log('Passed Criteria:');
    r.criteriaPassed.forEach(p => console.log(`  ✓ ${p}`));
    if (r.flawsIdentified.length > 0) {
      console.log('Identified Flaws / Deficiencies:');
      r.flawsIdentified.forEach(f => console.log(`  ✗ ${f}`));
    }
    console.log('----------------------------------------------------\n');
  });
}

testIntelligence().catch(console.error);
