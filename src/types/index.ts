export interface ArtisanVoiceProfile {
  artisan_name: string;
  generation: string;
  cluster: string;
  dialect: string;
  raw_spoken_text: string;
  english_translation: string;
  video_documentary_id: string;
  portrait_url: string;
}

export interface AntiCounterfeitGuide {
  pure_silk_burn_test: {
    method: string;
    authentic_signal: string;
    fake_signal: string;
  };
  pure_zari_test: {
    method: string;
    authentic_signal: string;
    fake_signal: string;
  };
  korvai_interlock_test: {
    method: string;
    authentic_signal: string;
    fake_signal: string;
  };
  gi_tag_number: string;
  silk_mark_serial: string;
}

export interface ProductPricing {
  artisan_payout_inr: number;
  fair_market_inr: number;
  global_luxury_usd: number;
  artisan_share_percentage: number;
  // Compatibility fallbacks for UI
  inr?: number;
  usd_estimate?: number;
}

export interface TechnicalSpecifications {
  material: string;
  technique: string;
  zari_type: string;
  dyes_used: string;
  production_time_days: number;
  dimensions: string;
  care_instructions: string;
}

export interface GlobalBuyerStory {
  title: string;
  tagline: string;
  narrative: string;
  heritage_motif: string;
}

export interface KalaiPechuProduct {
  product_id: string;
  artisan_voice_profile: ArtisanVoiceProfile;
  craft_type: string;
  pricing: ProductPricing;
  technical_specifications: TechnicalSpecifications;
  anti_counterfeit: AntiCounterfeitGuide;
  global_buyer_story: GlobalBuyerStory;
  spoken_confirmation_script: string;
  created_at: string;
  photo_urls: string[];
  // Flat compatibility properties so legacy UI access never throws undefined
  artisan_name?: string;
  location?: string;
}

export interface InquiryMessage {
  id: string;
  sender: 'buyer' | 'artisan';
  text_english: string;
  text_regional?: string;
  timestamp: string;
}
