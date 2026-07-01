"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Craft() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const craftItems = [
    {
      id: "staircase",
      title: "Monolithic Spiral Travertine Staircase",
      tag: "Interior Architecture",
      image: "/images/editorial/staircase.png",
      colSpan: "md:col-span-8",
      aspectRatio: "aspect-[4/3] md:aspect-[16/10]",
      details: "Solid Roman travertine steps carved with seamless rounded nosing and minimal brushed bronze balustrade. Naturally sunlit from a vaulted ceiling skylight.",
      technical: "Material Spec: Honed Travertine // Location: Villa Govinda, Hyderabad",
    },
    {
      id: "stone",
      title: "Roman Travertine Honed Macro Specimen",
      tag: "Material Closeup",
      image: "/images/craft/stone-closeup.webp",
      colSpan: "md:col-span-4",
      aspectRatio: "aspect-[4/5]",
      details: "Extreme close-up showing fossilized voids, mineral pitting, and natural honey veins under low-angle grazing warm light.",
      technical: "Macro Study // Lens: f/2.8 90mm // Honor Grade",
    },
    {
      id: "glass",
      title: "Prismatic Caustics Refraction",
      tag: "Material Study",
      image: "/images/craft/glass-reflection.webp",
      colSpan: "md:col-span-4",
      aspectRatio: "aspect-[4/5]",
      details: "Solar rays splitting spectral color bands across heavy architectural glass edges, casting amber and ice-blue caustic light reflections.",
      technical: "Refractive Index: 1.54 // Golden Hour Refraction",
    },
    {
      id: "living",
      title: "Vaulted Conversation Pit & Basalt Hearth",
      tag: "Space Design",
      image: "/images/editorial/living.png",
      colSpan: "md:col-span-8",
      aspectRatio: "aspect-[4/3] md:aspect-[16/10]",
      details: "Sunken cream linen upholstery surrounding a travertine coffee table. Framed by board-formed concrete structural ceilings and a massive volcanic fireplace.",
      technical: "Exposure: Natural Daylight // Location: Peak Pavilion, Zermatt",
    },
    {
      id: "water",
      title: "Basin Ripples & Amber Radiance",
      tag: "Zen Landscape",
      image: "/images/craft/water-detail.webp",
      colSpan: "md:col-span-6",
      aspectRatio: "aspect-[16/10]",
      details: "A single concentric ripple disturbance across mirror-still water contained within a raw dark volcanic stone collection basin.",
      technical: "Reflective Resonance // Fluidity Study // Zen Garden",
    },
    {
      id: "blueprint",
      title: "Hand-Drafted Architectural Ledger",
      tag: "Drafting & Analog Craft",
      image: "/images/craft/blueprint-detail.webp",
      colSpan: "md:col-span-6",
      aspectRatio: "aspect-[16/10]",
      details: "Precise dimensions and thin navy ink layout drawn on thick cream cotton sheets, accompanied by solid bronze drafting instruments.",
      technical: "Analog Craft // Scale 1:50 // Ink & Heavy Cotton Paper",
    },
  ];

  return (
    <section id="craft" className="py-24 bg-[#0e0b08] text-cream border-t border-outline/20">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Editorial Header */}
        <div className="max-w-2xl mb-20">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-gold"></span>
            <span className="text-[10px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
              Architectural Ledger
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-cream font-serif mb-6 leading-tight">
            THE ANATOMY OF <br />
            <span className="italic font-light">CRAFTSMANSHIP</span>
          </h2>
          <p className="text-xs md:text-sm text-cream/60 font-sans font-light tracking-widest leading-relaxed">
            Exploring the micro-relationships of solid stone, refracting glass, fluid motion, and rigorous analog floor drafts that dictate our structural philosophy.
          </p>
        </div>

        {/* Asymmetric Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {craftItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item.image)}
              className={`group relative overflow-hidden border border-outline/10 bg-surface flex flex-col justify-end cursor-pointer ${item.colSpan}`}
            >
              {/* Image Frame with Aspect Ratio */}
              <div className={`relative w-full ${item.aspectRatio} overflow-hidden`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1.8s] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-[1.05]"
                />
                
                {/* Visual Overlay Shaders */}
                <div className="absolute inset-0 bg-ink/10 transition-colors duration-500 group-hover:bg-ink/35"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0b08]/90 via-[#0e0b08]/20 to-transparent"></div>
              </div>

              {/* Grid content and information */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out flex flex-col text-left">
                <span className="text-[8px] tracking-[0.35em] text-gold font-sans font-semibold uppercase mb-2">
                  {item.tag}
                </span>
                <h3 className="text-lg md:text-xl font-serif text-cream mb-2 transition-colors duration-300 group-hover:text-gold">
                  {item.title}
                </h3>
                
                {/* Description expanded on hover */}
                <div className="max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-700 ease-in-out">
                  <p className="text-[10px] text-cream/70 font-sans font-light tracking-widest leading-relaxed mb-4">
                    {item.details}
                  </p>
                  <p className="text-[8px] text-cream/40 font-sans tracking-[0.2em] uppercase border-t border-outline/20 pt-2 font-medium">
                    {item.technical}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (for full resolution viewing) */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-100 bg-ink/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer animate-fade-in"
        >
          <div className="relative w-full max-w-5xl aspect-[16/10] border border-outline/30 bg-surface">
            <Image
              src={selectedImage}
              alt="Govinda Properties High Resolution Asset Specimen"
              fill
              className="object-contain"
            />
            {/* Close button indicator */}
            <div className="absolute top-4 right-4 z-10 text-[9px] tracking-[0.3em] font-sans text-cream/60 bg-ink/75 px-4 py-2 border border-outline/30 uppercase">
              Click Anywhere to Close
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
