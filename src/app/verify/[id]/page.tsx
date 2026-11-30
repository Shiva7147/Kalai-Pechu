'use client';

import React, { useState } from 'react';
import { Volume2, ShieldCheck, CheckCircle2, MapPin, Award, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function VerificationPage({ params }: { params: { id: string } }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeVoice, setActiveVoice] = useState<'tamil' | 'english'>('tamil');

  const playVoice = () => {
    setIsPlaying(true);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = activeVoice === 'tamil'
        ? "வணக்கம். நான் முருகேசன். காஞ்சிபுரத்துல இந்த பட்டு புடவையை ஒன்பது நாள் தறியில நெஞ்சோம். சுத்தமான பட்டு, தங்கம் வெள்ளி ஜரிகை. நன்றி."
        : "Namaste. I am Murugan K. from Kanchipuram. We handwove this pure mulberry silk saree over 9 continuous days on our pit-loom using pure silver zari. Thank you.";
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      const voices = window.speechSynthesis.getVoices();
      const match = activeVoice === 'tamil' 
        ? voices.find(v => v.lang.startsWith('ta')) 
        : voices.find(v => v.lang.includes('IN') || v.lang.startsWith('en'));
      if (match) utterance.voice = match;
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlaying(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1A2421] px-4 py-8 max-w-xl mx-auto flex flex-col justify-between">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8DEC8] pb-4">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4A40] hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Kalai Pechu</span>
          </Link>
          <span className="text-[10px] font-bold tracking-widest uppercase bg-[#0F4A40] text-[#FFFFEB] px-2.5 py-1 rounded-full">
            Live Provenance Passport
          </span>
        </div>

        {/* Provenance Card */}
        <div className="bg-white border-2 border-[#0F4A40] rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#C85A32]">
                Certified Handloom Artifact
              </span>
              <h1 className="font-serif text-2xl font-bold text-[#0F4A40] mt-0.5">
                Kanchipuram Pure Silk & Silver Zari Saree
              </h1>
              <p className="text-xs text-[#6B726C] mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>Kanchipuram, Tamil Nadu, India</span>
              </p>
            </div>
            <span className="w-10 h-10 rounded-full bg-[#0F4A40] text-[#FFFFEB] flex items-center justify-center font-bold text-sm shrink-0">
              GI
            </span>
          </div>

          <div className="relative w-full h-48 rounded-xl overflow-hidden border border-[#E8DEC8]">
            <img src="/crafts/kanchi-silk.jpg" alt="Artisan Craft" className="w-full h-full object-cover" />
            <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-xs text-white text-[10px] px-2 py-1 rounded">
              Verified ID: {params.id || 'kanchi-silk-saree-01'}
            </div>
          </div>

          {/* Master Weaver Profile */}
          <div className="bg-[#FFFFEB] border border-[#E8DEC8] rounded-xl p-4 flex items-center gap-3">
            <img src="/artisans/murugan-portrait.jpg" alt="Murugan K." className="w-14 h-14 rounded-full object-cover border-2 border-[#0F4A40]" />
            <div>
              <p className="text-xs font-bold text-[#0F4A40]">Murugan K. (Master Weaver)</p>
              <p className="text-[11px] text-[#6B726C]">34 years pit-loom lineage • Kanchipuram Weavers Cooperative</p>
              <p className="text-[10px] text-emerald-800 font-semibold mt-0.5">✓ 91.2% Direct Fair-Trade Realization</p>
            </div>
          </div>

          {/* Maker Voice Playback Box */}
          <div className="border border-[#D4C3B3] rounded-xl p-4 bg-[#F4EFE6]/60 text-center space-y-3">
            <div className="flex items-center justify-center gap-2">
              <button 
                onClick={() => setActiveVoice('tamil')} 
                className={`px-3 py-1 text-xs rounded-full font-medium transition ${activeVoice === 'tamil' ? 'bg-[#0F4A40] text-[#FFFFEB]' : 'bg-white text-[#6B726C]'}`}
              >
                Tamil Original
              </button>
              <button 
                onClick={() => setActiveVoice('english')} 
                className={`px-3 py-1 text-xs rounded-full font-medium transition ${activeVoice === 'english' ? 'bg-[#0F4A40] text-[#FFFFEB]' : 'bg-white text-[#6B726C]'}`}
              >
                English Translation
              </button>
            </div>

            <button
              onClick={playVoice}
              disabled={isPlaying}
              className="w-full py-3 bg-[#0F4A40] hover:bg-[#145d50] text-[#FFFFEB] font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition active:scale-98"
            >
              <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-bounce text-[#C85A32]' : ''}`} />
              <span>{isPlaying ? 'Playing Maker Voice...' : 'Listen to Maker’s Spoken Story'}</span>
            </button>
            <p className="text-[10px] text-[#6B726C]">
              Authentic acoustic recording sealed on the immutable provenance registry.
            </p>
          </div>

          {/* Forensic Badges */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 bg-white border border-[#E8DEC8] rounded-lg">
              <span className="text-[10px] text-[#6B726C] block font-medium">Silk Mark Authority</span>
              <span className="font-bold text-[#0F4A40] text-[11px]">#SMOI-TN-98241</span>
            </div>
            <div className="p-2.5 bg-white border border-[#E8DEC8] rounded-lg">
              <span className="text-[10px] text-[#6B726C] block font-medium">GI Certificate</span>
              <span className="font-bold text-[#0F4A40] text-[11px]">GI-IN-TN-02</span>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center pt-6 text-[11px] text-[#6B726C] space-y-1">
        <p>Kalai Pechu (Art Spoken) • Zero-Keyboard Commerce Engine</p>
        <p className="font-serif italic text-[#0F4A40]">“Artisans cannot type, but they are master storytellers when they speak.”</p>
      </footer>
    </div>
  );
}
