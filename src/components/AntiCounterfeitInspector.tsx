import React from 'react';
import { Flame, Sparkles, ShieldAlert, CheckCircle, Search } from 'lucide-react';
import { AntiCounterfeitGuide } from '@/types';

interface AntiCounterfeitProps {
  guide: AntiCounterfeitGuide;
}

export const AntiCounterfeitInspector: React.FC<AntiCounterfeitProps> = ({ guide }) => {
  return (
    <div className="bg-white border border-[#E8DEC8] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#F4EFE6]">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-[#C85A32]">
            Heritage Protection Protocol
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#0F4A40] mt-0.5">
            How to Authenticate & Expose Counterfeits
          </h3>
          <p className="text-xs text-[#6B726C] mt-1 max-w-xl">
            Lakhs and crores of rupees are spent on imitation powerloom fabrics falsely labeled as handloom. 
            Kalai Pechu empowers the buyer with physical forensic tests and origin certificates.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#FFFFEB] border border-[#D4C3B3] px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#0F4A40]">
          <ShieldAlert className="w-4 h-4 text-[#C85A32]" />
          <span>Silk Mark: #{guide.silk_mark_serial}</span>
        </div>
      </div>

      {/* 3 Physical Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Test 1: Burn Test */}
        <div className="p-4 bg-[#FBF9F5] border border-[#E8DEC8] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#C85A32]">
            <Flame className="w-5 h-5" />
            <h4 className="font-serif font-bold text-sm text-[#1A2421]">1. The Silk Burn Test</h4>
          </div>
          <p className="text-[11px] text-[#6B726C] leading-relaxed">
            {guide.pure_silk_burn_test.method}
          </p>
          <div className="space-y-1.5 pt-1 text-[11px]">
            <div className="p-2 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg">
              <strong>✓ Pure Silk:</strong> {guide.pure_silk_burn_test.authentic_signal}
            </div>
            <div className="p-2 bg-rose-50 border border-rose-200 text-rose-900 rounded-lg">
              <strong>✗ Fake / Art Silk:</strong> {guide.pure_silk_burn_test.fake_signal}
            </div>
          </div>
        </div>

        {/* Test 2: Zari Scratch Test */}
        <div className="p-4 bg-[#FBF9F5] border border-[#E8DEC8] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#D97706]">
            <Sparkles className="w-5 h-5" />
            <h4 className="font-serif font-bold text-sm text-[#1A2421]">2. The Pure Zari Test</h4>
          </div>
          <div className="w-full h-28 rounded-lg overflow-hidden border border-[#E8DEC8] relative">
            <img src="/crafts/zari-scratch-test.jpg" alt="Macro Zari Scratch Test" className="w-full h-full object-cover" />
            <span className="absolute bottom-1 right-1 bg-black/60 text-[9px] text-white px-1.5 py-0.5 rounded font-mono">
              Pure Silk Core Macro
            </span>
          </div>
          <p className="text-[11px] text-[#6B726C] leading-relaxed">
            {guide.pure_zari_test.method}
          </p>
          <div className="space-y-1.5 pt-1 text-[11px]">
            <div className="p-2 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg">
              <strong>✓ Pure Zari:</strong> {guide.pure_zari_test.authentic_signal}
            </div>
            <div className="p-2 bg-rose-50 border border-rose-200 text-rose-900 rounded-lg">
              <strong>✗ Plastic Zari:</strong> {guide.pure_zari_test.fake_signal}
            </div>
          </div>
        </div>

        {/* Test 3: Korvai Interlock Test */}
        <div className="p-4 bg-[#FBF9F5] border border-[#E8DEC8] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#0F4A40]">
            <Search className="w-5 h-5" />
            <h4 className="font-serif font-bold text-sm text-[#1A2421]">3. The Korvai Interlock</h4>
          </div>
          <p className="text-[11px] text-[#6B726C] leading-relaxed">
            {guide.korvai_interlock_test.method}
          </p>
          <div className="space-y-1.5 pt-1 text-[11px]">
            <div className="p-2 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg">
              <strong>✓ 2-Weaver Loom:</strong> {guide.korvai_interlock_test.authentic_signal}
            </div>
            <div className="p-2 bg-rose-50 border border-rose-200 text-rose-900 rounded-lg">
              <strong>✗ Machine Fake:</strong> {guide.korvai_interlock_test.fake_signal}
            </div>
          </div>
        </div>
      </div>

      {/* Official Government & Ministry Certifying Bodies */}
      <div className="space-y-3 pt-2">
        <h4 className="font-serif font-bold text-sm text-[#0F4A40] flex items-center gap-2">
          <span>Official Certifying Authorities & Verification Partners</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {/* Certificate 1: Silk Mark */}
          <div className="p-3 bg-[#FFFFEB] border border-[#D4C3B3] rounded-xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#0F4A40]">Silk Mark Organisation</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">Govt of India</span>
            </div>
            <p className="text-[11px] text-[#6B726C]">Central Silk Board, Ministry of Textiles</p>
            <p className="text-[10px] font-mono font-bold text-[#C85A32]">Certificate #{guide.silk_mark_serial || 'SMOI-TN-98241'}</p>
          </div>

          {/* Certificate 2: GI Registry */}
          <div className="p-3 bg-[#FFFFEB] border border-[#D4C3B3] rounded-xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#0F4A40]">Geographical Indication (GI)</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">Intellectual Property</span>
            </div>
            <p className="text-[11px] text-[#6B726C]">GI Registry of India, Chennai (GI Act 1999)</p>
            <p className="text-[10px] font-mono font-bold text-[#C85A32]">Tag #{guide.gi_tag_number || 'GI-IN-TN-02'}</p>
          </div>

          {/* Certificate 3: Handloom Mark */}
          <div className="p-3 bg-[#FFFFEB] border border-[#D4C3B3] rounded-xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#0F4A40]">National Handloom Mark</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">Development Commissioner</span>
            </div>
            <p className="text-[11px] text-[#6B726C]">Ministry of Textiles, Government of India</p>
            <p className="text-[10px] font-mono font-bold text-[#C85A32]">Auth ID #HLM-TN-KAN-2024</p>
          </div>
        </div>
      </div>

      {/* Official Government GI Tag & Registry Stamp */}
      <div className="p-4 bg-[#FFFFEB] border border-[#D4C3B3] rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-[#0F4A40] text-[#FFFFEB] flex items-center justify-center font-bold text-sm">
            GI
          </span>
          <div>
            <span className="font-bold text-[#0F4A40] block">Geographical Indication (GI) Certified Origin</span>
            <span className="text-[#6B726C] text-[11px]">Registered Geographical Registry Tag #{guide.gi_tag_number} • Kanchipuram Weavers Collective</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-800 font-semibold bg-emerald-100 px-3 py-1 rounded-full text-[11px]">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
          <span>Non-Falsifiable Origin Provenance</span>
        </div>
      </div>
    </div>
  );
};
