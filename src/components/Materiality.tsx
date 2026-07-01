"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Materiality() {
  const [activeMaterial, setActiveMaterial] = useState(0);

  const materials = [
    {
      index: "01",
      name: "Roman Travertine",
      type: "Monolithic Stone",
      image: "/images/materials/travertine.png",
      palette: ["#F5EFE4", "#E7DECF", "#C8A96A"],
      description:
        "Sculpted from raw ancient Italian quarries. Our Roman travertine is honed to a matte-satin texture, preserving natural pore cavities and organic cream-honey strata lines for monumental architectural permanence.",
    },
    {
      index: "02",
      name: "Brushed Bronze",
      type: "Living Metal",
      image: "/images/materials/bronze.png",
      palette: ["#8A6A3E", "#604C2E", "#17130F"],
      description:
        "Forged hand-brushed custom hardware accents and structural trims. Our living bronze features directional brush scoring that naturally oxidizes over time, reacting beautifully to ambient lighting.",
    },
    {
      index: "03",
      name: "European Smoked Oak",
      type: "Organic Wood",
      image: "/images/materials/oak.png",
      palette: ["#231E19", "#3B332A", "#120F0C"],
      description:
        "Deeply smoked and double-oiled oak paneling. Displays elegant vertical cathedral rings and dark espresso wood grain, providing deep tactile warmth to vaulted structural ceilings and private study rooms.",
    },
  ];

  return (
    <section id="materiality" className="py-24 bg-ink text-cream border-t border-outline/20">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Material Selector list */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-gold"></span>
              <span className="text-[10px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
                Bespoke Textures
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-cream font-serif mb-12 leading-tight">
              SCULPTED <br />
              <span className="italic font-light">MATERIALITY</span>
            </h2>

            <div className="flex flex-col gap-6">
              {materials.map((material, idx) => (
                <div
                  key={material.index}
                  onClick={() => setActiveMaterial(idx)}
                  onMouseEnter={() => setActiveMaterial(idx)}
                  className={`group flex items-start gap-6 border-b border-outline/20 pb-6 cursor-pointer transition-all duration-500 ${
                    activeMaterial === idx ? "border-gold" : "hover:border-cream/40"
                  }`}
                >
                  {/* Number */}
                  <span
                    className={`font-serif text-sm tracking-wider transition-colors duration-300 ${
                      activeMaterial === idx ? "text-gold" : "text-cream/30"
                    }`}
                  >
                    {material.index}
                  </span>

                  {/* Name, Type & Description */}
                  <div className="flex-1">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3
                        className={`text-lg md:text-xl font-serif transition-colors duration-300 ${
                          activeMaterial === idx ? "text-gold" : "text-cream/70"
                        }`}
                      >
                        {material.name}
                      </h3>
                      <span className="text-[9px] font-sans font-medium tracking-[0.2em] text-cream/40 uppercase">
                        {material.type}
                      </span>
                    </div>

                    {/* Expandable description */}
                    <div
                      className={`overflow-hidden transition-all duration-700 ease-in-out ${
                        activeMaterial === idx ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="text-[11px] text-cream/65 font-sans font-light tracking-widest leading-relaxed max-w-sm">
                        {material.description}
                      </p>
                      
                      {/* Material Palette Swatch Blocks */}
                      <div className="flex items-center gap-2 mt-4">
                        {material.palette.map((color, cIdx) => (
                          <div
                            key={cIdx}
                            className="w-8 h-3 border border-outline/40"
                            style={{ backgroundColor: color }}
                            title={color}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Specimen visual panel featuring the high-contrast horizontal wipe transitions */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-lg aspect-[3/4] overflow-hidden border border-outline/30 bg-surface">
              {/* Stacked Images using clip-path wipe reveal transitions */}
              {materials.map((material, idx) => (
                <div
                  key={material.index}
                  className="absolute inset-0 transition-all duration-[1.2s] cubic-bezier(0.16, 1, 0.3, 1)"
                  style={{
                    zIndex: activeMaterial === idx ? 2 : 1,
                    clipPath:
                      activeMaterial === idx
                        ? "inset(0 0 0 0)"
                        : "inset(0 0 0 100%)",
                  }}
                >
                  <Image
                    src={material.image}
                    alt={material.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[4s] ease-out-sine scale-[1.04]"
                    priority
                  />
                  {/* Subtle edge highlight wipe shadow to emphasize depth */}
                  {activeMaterial === idx && (
                    <div className="absolute inset-y-0 left-0 w-[2px] bg-gold/50 shadow-[0_0_15px_rgba(200,169,106,0.8)] animate-pulse"></div>
                  )}
                </div>
              ))}

              {/* Decorative Frame Elements */}
              <div className="absolute top-4 left-4 z-10 text-[8px] font-sans text-cream/40 uppercase tracking-[0.3em]">
                Specimen Analysis // GOVINDA_MAT
              </div>
              <div className="absolute bottom-4 right-4 z-10 text-[8px] font-sans text-cream/40 uppercase tracking-[0.3em]">
                Reflectance Scale: Honed 25%
              </div>
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5 z-10 text-[8px] font-sans text-gold uppercase tracking-[0.3em]">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping"></span>
                Active Material
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
