import { KalaiPechuProduct } from '@/types';

/**
 * Universal WhatsApp Commerce Deep-Link & Message Formatter.
 * Enables 1-tap cart inquiries and order creation directly via WhatsApp.
 */
export class WhatsAppCommerceAdapter {
  public static generateOrderLink(product: KalaiPechuProduct, buyerMessage?: string): string {
    const artisanName = product.artisan_voice_profile?.artisan_name || 'Master Artisan';
    const cluster = product.artisan_voice_profile?.cluster || 'Tamil Nadu';
    const priceINR = product.pricing?.artisan_payout_inr || 4500;
    const priceUSD = product.pricing?.global_luxury_usd || 84;

    const defaultText = `Namaste! I would like to purchase the *${product.global_buyer_story.title}* crafted by *${artisanName}* (${cluster}).\n\nFair Maker Price: ₹${priceINR} ($${priceUSD} USD)\nReference ID: ${product.product_id}\n\nPlease confirm availability and dispatch details.`;
    
    const text = buyerMessage || defaultText;
    const encoded = encodeURIComponent(text);
    return `https://wa.me/919876543210?text=${encoded}`;
  }
}
