'use client';

import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { KalaiPechuProduct } from '@/types';
import { ShieldCheck, Volume2, Printer } from 'lucide-react';

interface PrintableAuthenticityTagProps {
  product: KalaiPechuProduct;
}

export const PrintableAuthenticityTag: React.FC<PrintableAuthenticityTagProps> = ({ product }) => {
  const originUrl = typeof window !== 'undefined' ? window.location.origin : 'https://kalaipéchu.artisans.org';
  const qrTargetUrl = `${originUrl}/showcase/${product.product_id}`;

  const handlePrint = () => {
    window.print();
  };

  const artisanName = product.artisan_voice_profile?.artisan_name || 'Murugan Krishnamoorthy';
  const cluster = product.artisan_voice_profile?.cluster || 'Kanchipuram, Tamil Nadu';

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center justify-between w-full max-w-md px-1">
        <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Physical Packaging Slip-In Tag</span>
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 shadow-sm"
        >
          <Printer className="w-3.5 h-3.5 text-neutral-600" />
          Print 3×2 Tag
        </button>
      </div>

      {/* 3x2 inch printable tag styling */}
      <div
        id="printable-tag"
        className="w-[340px] h-[210px] bg-[#FAF8F5] border-2 border-[#D4C3B3] rounded-lg p-3.5 flex flex-col justify-between shadow-sm select-none relative overflow-hidden"
        style={{ fontFamily: 'sans-serif' }}
      >
        <div className="absolute inset-1.5 border border-[#E6DCD1] rounded pointer-events-none" />

        {/* Header */}
        <div className="flex items-start justify-between relative z-10">
          <div>
            <div className="flex items-center gap-1">
              <span className="text-[13px] font-bold text-neutral-900 tracking-tight">KALAI PECHU</span>
              <span className="text-[10px] text-[#C85A32] font-semibold uppercase">Heritage</span>
            </div>
            <p className="text-[10px] text-neutral-600 mt-0.5">Direct Artisan Provenance Seal</p>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-neutral-500 bg-[#EFE9E0] px-2 py-0.5 rounded font-mono">
            <span>ID:</span>
            <span className="font-bold text-neutral-800">{product.product_id.toUpperCase()}</span>
          </div>
        </div>

        {/* Center Details */}
        <div className="grid grid-cols-3 gap-2 items-center my-1 relative z-10">
          <div className="col-span-2 space-y-1">
            <h4 className="text-[12px] font-semibold text-neutral-900 line-clamp-1 leading-tight">
              {product.global_buyer_story.title}
            </h4>
            <p className="text-[10px] text-neutral-600 line-clamp-1">
              <span className="font-medium text-neutral-800">Master:</span> {artisanName}
            </p>
            <p className="text-[10px] text-neutral-600 line-clamp-1">
              <span className="font-medium text-neutral-800">Origin:</span> {cluster}
            </p>
            <div className="flex items-center gap-1.5 pt-0.5">
              <span className="inline-block text-[9px] px-1.5 py-0.5 bg-amber-100 text-amber-900 rounded font-medium">
                {product.technical_specifications.production_time_days} Days Hand-Loomed
              </span>
              <span className="inline-block text-[9px] px-1.5 py-0.5 bg-stone-200 text-stone-800 rounded">
                100% Pure
              </span>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center justify-center p-1 bg-white rounded border border-[#E0D5C7]">
            <QRCodeSVG value={qrTargetUrl} size={64} level="M" />
            <span className="text-[7px] text-neutral-500 mt-0.5 text-center leading-none">Scan to hear voice</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-[#E8DFC8] text-[9px] text-neutral-500 relative z-10">
          <div className="flex items-center gap-1 text-emerald-800">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            <span>Fair Trade Verified</span>
          </div>
          <div className="flex items-center gap-1 text-[#C85A32]">
            <Volume2 className="w-3 h-3" />
            <span>Artisan Spoken Heritage</span>
          </div>
        </div>
      </div>
    </div>
  );
};
