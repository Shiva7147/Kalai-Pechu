import React from 'react';
import { Users, Store, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const ValueChainMatrix: React.FC = () => {
  return (
    <div className="bg-white border border-[#E8DEC8] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="pb-4 border-b border-[#F4EFE6]">
        <span className="text-xs uppercase tracking-widest font-bold text-[#C85A32]">
          Fair-Trade Ecosystem Architecture
        </span>
        <h3 className="font-serif text-2xl font-bold text-[#0F4A40] mt-0.5">
          How Every Stakeholder Wins (Artisan ↔ Middleman ↔ Buyer)
        </h3>
        <p className="text-xs text-[#6B726C] mt-1 max-w-2xl leading-relaxed">
          Traditional trade breaks down because middlemen exploit the language wall to take 85% margins, while buyers have zero trust in provenance. 
          Kalai Pechu transforms the middleman into a certified logistics aggregator, elevates the artisan to a verified creator, and gives the buyer undeniable heirloom proof.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stakeholder 1: The Artisan */}
        <div className="p-5 bg-[#FFFFEB] border border-[#EADFCB] rounded-2xl space-y-3 relative overflow-hidden">
          <div className="flex items-center gap-2.5 text-[#0F4A40]">
            <div className="p-2 bg-[#0F4A40] text-[#FFFFEB] rounded-xl">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-[#1A2421]">1. The Artisan</h4>
              <span className="text-[10px] text-[#C85A32] font-semibold uppercase tracking-wider">The Living Heritage</span>
            </div>
          </div>
          
          <div className="space-y-2 text-xs text-[#1A2421] pt-1">
            <p><strong>Pain Point Solved:</strong> Locked out by typing and English forms; speaks freely in their dialect.</p>
            <p><strong>Economic Realization:</strong> Payout jumps from ₹1,200 to <strong>₹4,500 – ₹6,800</strong> directly into bank accounts via ONDC settlements.</p>
            <p><strong>Cultural Dignity:</strong> Their actual spoken voice and family name are permanently embedded in the slip-in tag QR code.</p>
          </div>

          <div className="pt-2 border-t border-[#E8DFC8] flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>90%+ Realization Retained</span>
          </div>
        </div>

        {/* Stakeholder 2: The Trustified Middleman / Co-op */}
        <div className="p-5 bg-[#FBF9F5] border border-[#E8DEC8] rounded-2xl space-y-3 relative overflow-hidden">
          <div className="flex items-center gap-2.5 text-[#D97706]">
            <div className="p-2 bg-[#D97706] text-white rounded-xl">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-[#1A2421]">2. Trustified Middleman</h4>
              <span className="text-[10px] text-[#D97706] font-semibold uppercase tracking-wider">Logistics & Aggregator</span>
            </div>
          </div>
          
          <div className="space-y-2 text-xs text-[#1A2421] pt-1">
            <p><strong>Pain Point Solved:</strong> Can&apos;t write poetry or market to high-paying international luxury boutiques in London or New York.</p>
            <p><strong>New Role:</strong> Operates as a certified ONDC fulfillment node. Earns a legitimate 8-10% packaging & quality inspection fee.</p>
            <p><strong>Speed:</strong> Catalog creation time drops from 45 minutes to <strong>60 seconds</strong> per craft SKU.</p>
          </div>

          <div className="pt-2 border-t border-[#E8DFC8] flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>High-Velocity Global Sales</span>
          </div>
        </div>

        {/* Stakeholder 3: The Conscious Buyer */}
        <div className="p-5 bg-[#FFFFEB] border border-[#EADFCB] rounded-2xl space-y-3 relative overflow-hidden">
          <div className="flex items-center gap-2.5 text-[#C85A32]">
            <div className="p-2 bg-[#C85A32] text-white rounded-xl">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-[#1A2421]">3. The Global Buyer</h4>
              <span className="text-[10px] text-[#C85A32] font-semibold uppercase tracking-wider">Conscious Collector</span>
            </div>
          </div>
          
          <div className="space-y-2 text-xs text-[#1A2421] pt-1">
            <p><strong>Pain Point Solved:</strong> Fear of paying thousands of dollars for synthetic polyester fakes from machine looms.</p>
            <p><strong>Proof of Provenance:</strong> Scans QR tag on box; hears the weaver speak in Tamil; gets burn test guidelines.</p>
            <p><strong>Direct Connection:</strong> Asks customization queries in English; artisan answers in village dialect.</p>
          </div>

          <div className="pt-2 border-t border-[#E8DFC8] flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>100% Verifiable Heirloom</span>
          </div>
        </div>
      </div>
    </div>
  );
};
