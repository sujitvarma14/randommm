"use client";

import React from "react";

interface Steward {
  name: string;
  role: string;
  focus: string;
  credentials: string;
  experience: string;
  initials: string;
}

export default function Team() {
  const stewards: Steward[] = [
    {
      name: "Julian Vane",
      role: "Founding Steward",
      focus: "Super-prime acquisitions, private client advocacy, European waterfront properties.",
      credentials: "20+ Years Legacy / Monaco & London Focus",
      experience: "Brokerage",
      initials: "JV",
    },
    {
      name: "Elena Rostova",
      role: "Principal Architect",
      focus: "Sculptural monolith architecture, sustainable green roofs, cantilevered cliffside engineering.",
      credentials: "Harvard GSD Alumna / Architectural Digest 100",
      experience: "Design",
      initials: "ER",
    },
    {
      name: "Lucas Thorne",
      role: "Global Wealth Liaison",
      focus: "Structured private registry transactions, multi-jurisdictional taxation, art collection vaults.",
      credentials: "Former Director of Sotheby's Private Sales",
      experience: "Registry",
      initials: "LT",
    },
  ];

  return (
    <section id="team" className="py-24 bg-surface border-t border-outline/20">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Header */}
        <div className="max-w-2xl mb-20 text-left">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-gold"></span>
            <span className="text-[10px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
              The Stewards
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-cream font-serif mb-6 leading-tight">
            TRUSTED PARTNERS & <br />
            <span className="italic font-light">ADVISORS</span>
          </h2>
          <p className="text-xs md:text-sm text-cream/60 font-sans font-light tracking-widest leading-relaxed">
            A discreet team of globally recognized real estate stewards, master architects, and wealth liaisons facilitating seamless estate handovers.
          </p>
        </div>

        {/* Stewards Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stewards.map((steward, idx) => (
            <div
              key={idx}
              className="bg-ink border border-outline/25 p-8 flex flex-col justify-between group hover:border-gold/40 transition-all duration-500 rounded-none relative"
            >
              <div>
                {/* Steward Initials Block (Luxury Emblem Style) */}
                <div className="w-16 h-16 border border-gold/30 text-gold flex items-center justify-center font-serif text-lg mb-8 group-hover:bg-gold/10 group-hover:border-gold transition-all duration-500">
                  {steward.initials}
                </div>

                {/* Info */}
                <span className="text-[9px] tracking-[0.3em] text-gold font-sans font-semibold uppercase mb-3 block">
                  {steward.role}
                </span>
                
                <h3 className="text-xl md:text-2xl text-cream font-serif mb-2 group-hover:text-gold transition-colors duration-300">
                  {steward.name}
                </h3>
                
                <p className="text-[10px] text-cream/45 font-sans font-medium tracking-widest mb-6">
                  {steward.credentials}
                </p>

                <div className="h-[1px] bg-outline/20 my-6" />

                <p className="text-xs text-cream/70 font-sans font-light tracking-widest leading-relaxed mb-6">
                  <span className="font-bold text-cream">Domain: </span>
                  {steward.focus}
                </p>
              </div>

              {/* Bottom Metadata bar */}
              <div className="mt-8 flex items-center justify-between text-[10px] font-sans tracking-widest text-cream/40 uppercase pt-4 border-t border-outline/10">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/50"></span>
                  {steward.experience}
                </span>
                
                <button
                  onClick={() => alert(`Initiating direct private line to Steward ${steward.name}.`)}
                  className="text-gold hover:text-gold/80 flex items-center gap-1 font-bold cursor-pointer transition-all uppercase text-[9px] tracking-[0.2em]"
                >
                  Connect Desk
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
