"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Amenities() {
  const amenitiesList = [
    {
      id: "spa",
      title: "Basalt Spa",
      category: "Rejuvenation",
      image: "/images/amenities/spa.png",
      details: "Heated basalt plunge pool, floor-recessed amber uplights, Japanese steam room.",
    },
    {
      id: "vault",
      title: "Art Vault",
      category: "Secured Gallery",
      image: "/images/amenities/vault.png",
      details: "Climate-controlled steel corridors, polished dark concrete, museum-grade spotlighting.",
    },
    {
      id: "pool",
      title: "Cliffside Pool",
      category: "Infinity Horizon",
      image: "/images/amenities/pool.png",
      details: "Zero-edge volcanic stone deck perfectly dissolving into the horizon at golden hour.",
    },
  ];

  return (
    <section id="amenities" className="py-24 bg-[#120f0c] border-t border-outline/20">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-gold"></span>
              <span className="text-[10px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
                Signature Living
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-cream font-serif leading-tight">
              COLLECTIVE <br />
              <span className="italic font-light">AMENITIES</span>
            </h2>
          </div>
          <p className="text-xs md:text-sm text-cream/60 font-sans font-light tracking-widest max-w-sm leading-relaxed">
            Sculpted custom retreats engineered into the physical landscape of each residency, prioritizing sensory beauty and total privacy.
          </p>
        </div>

        {/* Cards Grid with Curtain-Reveal Effect */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {amenitiesList.map((amenity, index) => (
            <div
              key={amenity.id}
              className="relative group h-[580px] overflow-hidden bg-ink border border-outline/10 flex flex-col justify-end p-8"
            >
              {/* Cover Curtain (Slides upward on group hover to reveal the image) */}
              <div className="absolute inset-0 bg-[#0e0b08] z-10 transition-transform duration-[1.2s] cubic-bezier(0.16, 1, 0.3, 1) group-hover:-translate-y-full"></div>

              {/* Underlying Image */}
              <div className="absolute inset-0 z-0 scale-[1.05] transition-transform duration-[1.5s] ease-out group-hover:scale-100">
                <Image
                  src={amenity.image}
                  alt={amenity.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                {/* Dark Bottom Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent"></div>
              </div>

              {/* Text & Content details (positioned on top, index keeps it over image but behind cover if not active, wait! We need z-20 so it remains clearly readable) */}
              <div className="relative z-20 flex flex-col justify-end text-left h-full pointer-events-none translate-y-6 transition-transform duration-[1s] cubic-bezier(0.16, 1, 0.3, 1) group-hover:translate-y-0">
                {/* Category tag */}
                <span className="text-[8px] tracking-[0.4em] text-gold font-sans font-semibold uppercase mb-3 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  {amenity.category}
                </span>

                {/* Title */}
                <h3 className="text-2xl text-cream font-serif mb-3 transition-colors duration-300 group-hover:text-gold">
                  {amenity.title}
                </h3>

                {/* Detail Description */}
                <p className="text-[11px] text-cream/70 font-sans font-light tracking-wider leading-relaxed opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  {amenity.details}
                </p>

                {/* Elegant subtle crosshair line decoration */}
                <div className="w-0 h-[1px] bg-gold/30 mt-4 transition-all duration-1000 group-hover:w-full"></div>
              </div>

              {/* Quick static preview text when NOT hovered */}
              <div className="absolute bottom-8 left-8 right-8 z-15 flex justify-between items-center transition-opacity duration-[0.8s] group-hover:opacity-0 group-hover:pointer-events-none">
                <span className="text-[10px] tracking-[0.3em] font-sans text-cream/40 uppercase">0{index + 1} / View</span>
                <span className="material-symbols-outlined text-gold/60 text-sm">north_east</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
