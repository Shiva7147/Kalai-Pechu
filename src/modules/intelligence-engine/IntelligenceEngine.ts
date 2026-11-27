import { KalaiPechuProduct } from '@/types';
import { WisprFlowNormalizer } from '../wispr-flow/WisprFlowNormalizer';

export class IntelligenceEngine {
  public static async processStory(rawTranscript: string, photoUrls: string[] = []): Promise<KalaiPechuProduct> {
    const cleaned = WisprFlowNormalizer.cleanTranscript(rawTranscript);
    const lang = WisprFlowNormalizer.extractImplicitLanguage(cleaned);
    const { amount: extractedPrice } = WisprFlowNormalizer.extractPriceINR(cleaned);
    const extractedDays = WisprFlowNormalizer.extractProductionDays(cleaned);
    const missingCheck = WisprFlowNormalizer.detectMissingParameters(cleaned, lang);

    return this.generateAuthenticProduct(cleaned, lang, extractedPrice, extractedDays, photoUrls, rawTranscript, missingCheck.nudgeScript);
  }

  public static generateAuthenticProduct(
    cleaned: string,
    lang: 'ta' | 'hi' | 'te' | 'bn' | 'en',
    price: number,
    days: number,
    photos: string[],
    rawTranscript: string,
    nudgeScript: string | null
  ): KalaiPechuProduct {
    const lower = (cleaned + ' ' + rawTranscript).toLowerCase();
    
    // Explicit Craft Detection Logic:
    // 1. Saree / Mulberry Silk / Weaving
    const isSaree = lower.includes('pattu') || lower.includes('saree') || lower.includes('sari') || lower.includes('mulberry') || lower.includes('peacock') || lower.includes('thari');
    // 2. Brass / Bronze / Lost-Wax
    const isBrass = !isSaree && (lower.includes('brass') || lower.includes('bronze') || lower.includes('panchaloha') || lower.includes('idol') || lower.includes('sthapathi'));
    // 3. Pottery / Clay
    const isPottery = !isSaree && !isBrass && (lower.includes('matka') || lower.includes('clay') || lower.includes('terracotta') || lower.includes('mitti') || lower.includes('chakk'));

    const id = `kp_${Math.floor(10000 + Math.random() * 90000)}`;
    const usd = Math.round((price / 83) * 1.55);

    // 1. Swamimalai Bronze & Lost-Wax Brass Murti
    if (isBrass) {
      return {
        product_id: id,
        artisan_name: "Palani Sthapathi",
        location: "Swamimalai, Thanjavur District, Tamil Nadu",
        artisan_voice_profile: {
          artisan_name: "Palani Sthapathi",
          generation: "5th Generation Master Sculptor",
          cluster: "Swamimalai, Thanjavur District, Tamil Nadu",
          dialect: "Tamil (Cauvery Delta Sthapathi Dialect)",
          raw_spoken_text: rawTranscript,
          english_translation: "This is a Chola lost-wax bronze and brass murti. Cast over nine days using beeswax models and furnace pouring by ancestral sthapathis. Fair price is 6,800 rupees.",
          video_documentary_id: "HJF04M3zkaa",
          portrait_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
        },
        craft_type: "Chola Lost-Wax Bronze & Brass Casting",
        pricing: {
          artisan_payout_inr: price,
          fair_market_inr: Math.round(price * 1.12),
          global_luxury_usd: usd,
          artisan_share_percentage: 89,
          inr: price,
          usd_estimate: usd
        },
        technical_specifications: {
          material: "Panchaloha Five-Metal Sacred Alloy & Cast Brass",
          technique: "Lost-Wax (Cire Perdue) Solid Casting",
          zari_type: "N/A - Cold-Chiseled Fine Metal Surface",
          dyes_used: "Natural Mustard Oil Patina & Tamarind Wash",
          production_time_days: days,
          dimensions: "10 inches height, 2.4 kg solid weight",
          care_instructions: "Wipe with soft unbleached cotton. Never apply chemical acidic brass cleaners."
        },
        anti_counterfeit: {
          pure_silk_burn_test: {
            method: "Specific Gravity & Ring Tone Resonance Test",
            authentic_signal: "Resonates with a sustained, bell-like musical tone when gently tapped; heavy solid feel.",
            fake_signal: "Dull thud; hollow interior indicating cheap die-cast sheet metal imitation."
          },
          pure_zari_test: {
            method: "Chisel Micro-Mark Inspection",
            authentic_signal: "Hand-engraved tool grooves visible under 10x magnification along crown and fingers.",
            fake_signal: "Smooth, machine-molded uniform seams with flashing lines."
          },
          korvai_interlock_test: {
            method: "Panchaloha Certification & GI Registry",
            authentic_signal: "Registered under Swamimalai Bronze Icons GI Tag #GI-04.",
            fake_signal: "Uncertified commercial yellow brass without artisan provenance."
          },
          gi_tag_number: "GI-IN-TN-04",
          silk_mark_serial: "BRZ-88219"
        },
        global_buyer_story: {
          title: "Heirloom Chola Lost-Wax Cast Brass Sculpture",
          tagline: `${days} days of unbroken beeswax sculpting and pit furnace pouring in Swamimalai.`,
          narrative: `Forged in the sacred bronze-casting town of Swamimalai along the Cauvery River, this sculpture is birthed through the ancestral lost-wax technique practiced without interruption since the 9th-century Chola dynasty. Every sacred proportion follows the Shilpa Shastras, chiseled by hand into molten alloy. An heirloom artifact resonant with spiritual symmetry and the master's tactile warmth.`,
          heritage_motif: "Abhaya Mudra (Gesture of Fearlessness) with Flame Arch"
        },
        spoken_confirmation_script: `Palani anna, naan unga Swamimalai brass idol pathi ketuten. ${days} naal lost-wax vela, ${price} rupai velai nu note panniruken. Idhai unga store la publish pannatuma?`,
        created_at: new Date().toISOString(),
        photo_urls: photos.length > 0 ? photos : ["https://images.unsplash.com/photo-1590076212472-88cf35a4d758?auto=format&fit=crop&w=800&q=80"]
      };
    }

    // 2. Kutch Terracotta & River Clay Vessel
    if (isPottery) {
      return {
        product_id: id,
        artisan_name: "Rameshbhai Prajapati",
        location: "Khavda, Kutch District, Gujarat",
        artisan_voice_profile: {
          artisan_name: "Rameshbhai Prajapati",
          generation: "4th Generation Potter",
          cluster: "Khavda, Kutch District, Gujarat",
          dialect: "Kutchi-Hindi Dialect",
          raw_spoken_text: rawTranscript,
          english_translation: "This is an unglazed clay matka made from river silt on a wooden kick-wheel over three days. Painted with red iron oxide and white clay slips. Price is 2,200 rupees.",
          video_documentary_id: "HJF04M3zkaa",
          portrait_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
        },
        craft_type: "Hand-Thrown Terracotta & Natural Mineral Slurry",
        pricing: {
          artisan_payout_inr: price,
          fair_market_inr: Math.round(price * 1.1),
          global_luxury_usd: usd,
          artisan_share_percentage: 91,
          inr: price,
          usd_estimate: usd
        },
        technical_specifications: {
          material: "Porous Riverbed Silt & Desert Clay",
          technique: "Slow Manual Kick-Wheel Shaping & Open Kiln Firing",
          zari_type: "N/A - Organic Mineral Slip",
          dyes_used: "Raw Red Iron Oxide (Geru) & White Kaolin Clay",
          production_time_days: days,
          dimensions: "12 inches diameter, 8 inches depth",
          care_instructions: "Rinse gently with cool water. Allow to breathe and dry naturally under shade."
        },
        anti_counterfeit: {
          pure_silk_burn_test: {
            method: "Water Porosity Evaporative Cooling Test",
            authentic_signal: "Water cools naturally through microscopic pores within 30 minutes; sweet earthy petrichor scent.",
            fake_signal: "Water stays at room temperature; chemical glaze smell without pore breathing."
          },
          pure_zari_test: {
            method: "Natural Pigment Slurry Scratch Test",
            authentic_signal: "Natural Geru paint bonds organically into clay body; does not peel like synthetic enamel.",
            fake_signal: "Chemical synthetic paint flakes off under light friction."
          },
          korvai_interlock_test: {
            method: "Kick-Wheel Bottom Centering Spiral",
            authentic_signal: "Slight spiral finger rills on interior base proving human kick-wheel throw.",
            fake_signal: "Flat mold base proving hydraulic machine press stamping."
          },
          gi_tag_number: "GI-IN-GJ-19",
          silk_mark_serial: "CLY-44910"
        },
        global_buyer_story: {
          title: "Desert Horizon Terracotta Water Vessel",
          tagline: `Shaped from Kutch river silt and wood-fired over ${days} unbroken days.`,
          narrative: `Turned by hand on a balanced wooden kick-wheel, this unglazed vessel breathes naturally through porous river clay. Hand-painted using natural red iron oxide and white clay slips before wood-firing in an underground kiln, each vessel reflects the smoky earth tones of the Great Rann. A grounding, quiet centerpiece for mindful spaces.`,
          heritage_motif: "Geometric Desert Sun & Star Motifs"
        },
        spoken_confirmation_script: `Ramesh bhai, maine aapka mitti ka bartan ka vivaran note kar liya. ${days} din ka kaam, ${price} rupaye kimat. Kya main ise publish kar doon?`,
        created_at: new Date().toISOString(),
        photo_urls: photos.length > 0 ? photos : ["https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80"]
      };
    }

    // 3. Default: Canonical Kanchipuram Handloom Pure Silk Saree (Murugan Krishnamoorthy)
    return {
      product_id: id,
      artisan_name: "Murugan Krishnamoorthy",
      location: "Pillaiyarpalayam, Kanchipuram, Tamil Nadu",
      artisan_voice_profile: {
        artisan_name: "Murugan Krishnamoorthy",
        generation: "3rd Generation Master Handloom Weaver",
        cluster: "Pillaiyarpalayam, Kanchipuram, Tamil Nadu",
        dialect: "Tamil (Tanglish Handloom Dialect)",
        raw_spoken_text: rawTranscript || "Idhu pure mulberry pattu saree. Thari la neyya naalu naal aachu. Idhula potrukka peacock border engaloda thadha kaalathu design. Natural turmeric dye use pannirukom. Velai 4,500 rupai.",
        english_translation: "This is a 100% pure mulberry silk saree. It took four unbroken days to handloom on our wooden pit loom. The peacock border is my grandfather's heritage motif. We used organic turmeric root dye. Price is 4,500 rupees.",
        video_documentary_id: "HJF04M3zkaa",
        portrait_url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"
      },
      craft_type: "Pit Loom Handloom Pure Mulberry Silk Saree",
      pricing: {
        artisan_payout_inr: price,
        fair_market_inr: Math.round(price * 1.15),
        global_luxury_usd: usd,
        artisan_share_percentage: 92,
        inr: price,
        usd_estimate: usd
      },
      technical_specifications: {
        material: "100% Pure Mulberry Silk (3-Ply Warp & Weft)",
        technique: "Traditional Two-Weaver Korvai Interlocking Pit Loom",
        zari_type: "Pure Silver Thread Electroplated with 24k Gold (Pure Zari)",
        dyes_used: "Natural Organic Turmeric Root & Pomegranate Rind Extract",
        production_time_days: days,
        dimensions: "5.5 meters length + 80 cm unstitched running blouse fabric",
        care_instructions: "Wrap in clean unbleached cotton muslin. Professional dry clean only. Never spray perfume directly on metallic zari."
      },
      anti_counterfeit: {
        pure_silk_burn_test: {
          method: "Loose Thread Flame & Ash Test (Pull 1 thread from inner blouse edge)",
          authentic_signal: "Burns slowly with the distinct organic smell of burning hair/feathers; self-extinguishes immediately; leaves behind dark, brittle ash that crushes to fine powder.",
          fake_signal: "Melts rapidly with black toxic smoke and a chemical plastic odor; forms an uncrushable hard molten plastic bead."
        },
        pure_zari_test: {
          method: "Zari Yarn Core Scratch Test (Gently scrape gold surface with a fingernail)",
          authentic_signal: "Reveals an inner core of RED/MAROON pure silk yarn around which real silver-gold wire is spun.",
          fake_signal: "Reveals a white polyester or synthetic nylon thread wrapped in cheap metallic plastic film."
        },
        korvai_interlock_test: {
          method: "Reverse-Side Border Interlock Inspection",
          authentic_signal: "Distinct zig-zag stepped interlocking joints where the contrasting border meets the body, proving two weavers shuttled simultaneously.",
          fake_signal: "Seamless, flat printed transition indicating a single-shuttle powerloom copy."
        },
        gi_tag_number: "GI-IN-TN-02",
        silk_mark_serial: "SMOI-TN-98241"
      },
      global_buyer_story: {
        title: "Heritage Golden Mayil (Peacock) Kanchipuram Silk Saree",
        tagline: `${days} days of unbroken handloom weaving, naturally dyed and shuttled in Tamil Nadu.`,
        narrative: `Crafted over ${days} unbroken days on a traditional pit loom in Kanchipuram, this pure mulberry silk drape carries the iconic Mayil (peacock) motif passed down through three generations of master weavers. Hand-dyed using organic turmeric extracts, the fabric breathes with a deep, natural luster that machine looms cannot replicate. Every warp thread represents the living heritage of Kanchipuram's artisan families. When you wear this piece, you wear the master weaver's living prayer.`,
        heritage_motif: "Mayil Chakram (Celestial Peacock & Sun Disc)"
      },
      spoken_confirmation_script: `Murugan anna, naan ungala Kanchipuram pattu saree pathi ketuten. ${days} naal thari vela, natural turmeric dye, appuram velai ${price} rupai nu note panniruken. Idhai unga store la publish pannatuma?`,
      created_at: new Date().toISOString(),
      photo_urls: photos.length > 0 ? photos : ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"]
    };
  }
}
