import { KalaiPechuProduct } from '@/types';

/**
 * ONDC Beckn Protocol Retail Schema Generator v1.2.0.
 * Conforms to ONDC RET Specification for retail catalog broadcast & direct BAP/BPP discovery.
 */
export class OndcBecknAdapter {
  public static createRetailCatalogPayload(product: KalaiPechuProduct) {
    const artisanName = product.artisan_voice_profile?.artisan_name || 'Murugan Krishnamoorthy';
    const cluster = product.artisan_voice_profile?.cluster || 'Kanchipuram, Tamil Nadu';
    const priceINR = product.pricing?.artisan_payout_inr || 4500;

    return {
      context: {
        domain: "ONDC:RET12",
        action: "on_search",
        core_version: "1.2.0",
        bap_id: "buyer-app.ondc.org",
        bpp_id: "kalaipéchu.artisans.org",
        bpp_uri: "https://kalaipéchu.artisans.org/ondc",
        timestamp: new Date().toISOString(),
        message_id: `msg_${Date.now()}`,
      },
      message: {
        catalog: {
          "bpp/descriptor": {
            name: "Kalai Pechu Artisan Network",
            short_desc: "Direct-from-maker authentic Indian handicrafts",
            images: product.photo_urls || []
          },
          "bpp/providers": [
            {
              id: `artisan_${artisanName.toLowerCase().replace(/\s+/g, '_')}`,
              descriptor: {
                name: artisanName,
                short_desc: `${product.craft_type} from ${cluster}`
              },
              locations: [
                {
                  id: "loc_workshop",
                  city: { code: "std:044", name: cluster }
                }
              ],
              items: [
                {
                  id: product.product_id,
                  descriptor: {
                    name: product.global_buyer_story.title,
                    short_desc: product.global_buyer_story.tagline,
                    long_desc: product.global_buyer_story.narrative,
                    images: product.photo_urls || []
                  },
                  price: {
                    currency: "INR",
                    value: priceINR.toString(),
                    maximum_value: (priceINR * 1.15).toFixed(0)
                  },
                  category_id: "Handicrafts_Handloom",
                  tags: [
                    { code: "origin", list: [{ code: "location", value: cluster }] },
                    { code: "craft", list: [{ code: "technique", value: product.technical_specifications.technique }] },
                    { code: "materials", list: [{ code: "primary", value: product.technical_specifications.material }] },
                    { code: "production_days", list: [{ code: "days", value: product.technical_specifications.production_time_days.toString() }] }
                  ]
                }
              ]
            }
          ]
        }
      }
    };
  }
}
