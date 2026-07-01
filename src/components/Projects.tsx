"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);

  const projectsList = [
    {
      id: "villa",
      title: "VILLA GOVINDA",
      subtitle: "Mediterranean Coastal Monolith",
      image: "/images/projects/villa-01.webp",
      metrics: {
        volume: "12,400 SQ. FT.",
        altitude: "140M ABOVE CLIFTS",
        structural: "TRAVERTINE & CONCRETE",
        pool: "32M HORIZON INFINITY",
      },
      description:
        "Sculpted into a rugged Mediterranean cliffside, Villa Govinda dissolves the distinction between concrete mastery and natural topography. Features sprawling cantilevered rooms projecting directly over the seawater.",
    },
    {
      id: "tower",
      title: "THE MONOLITH",
      subtitle: "Waterfront Architectural Prism",
      image: "/images/projects/tower-01.webp",
      metrics: {
        volume: "8,500 SQ. FT. PENTHOUSE",
        altitude: "210M MARINA GRID",
        structural: "DARK GLASS & BRONZE",
        pool: "ELEVATED PRIVATE PLUNGE",
      },
      description:
        "A slender dark glass and hand-brushed bronze rectangular prism dominant against the twilight harbor. An iconic architectural sculpture housing bespoke, multi-level sky-mansions with panoramic city skyline horizons.",
    },
    {
      id: "estate",
      title: "THE SANCTUARY",
      subtitle: "Off-Grid Tropical Peninsula",
      image: "/images/projects/estate-01.webp",
      metrics: {
        volume: "24,500 SQ. FT. PAVILIONS",
        altitude: "0M PRIVATE SHORELINE",
        structural: "LOCAL BASALT & OAK",
        pool: "NATURAL REEF LAGOON",
      },
      description:
        "Interconnected living roof pavilions woven through curated tropical banyan gardens. Surrounded by private white sands, including a dedicated superyacht dock, helipad, and total off-grid security systems.",
    },
  ];

  return (
    <section id="anthology" className="py-24 bg-[#0e0b08] text-cream border-t border-outline/20">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-gold"></span>
              <span className="text-[10px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
                Acquisition Portfolio
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-cream font-serif leading-tight">
              THE ARCHITECTURAL <br />
              <span className="italic font-light">ANTHOLOGY</span>
            </h2>
          </div>
          
          {/* Project Toggle Navigation Buttons */}
          <div className="flex gap-4 border-b border-outline/35 pb-2">
            {projectsList.map((project, idx) => (
              <button
                key={project.id}
                onClick={() => setActiveProject(idx)}
                className={`text-[10px] font-sans font-semibold tracking-[0.3em] uppercase transition-all duration-300 pb-2 border-b-2 -mb-[10px] ${
                  activeProject === idx
                    ? "text-gold border-gold"
                    : "text-cream/40 border-transparent hover:text-cream"
                }`}
              >
                {project.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Cinematic Parallax Slideshow Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heavy Asset Display */}
          <div className="lg:col-span-8 relative aspect-[16/9] w-full overflow-hidden border border-outline/25 bg-surface group">
            <Image
              src={projectsList[activeProject].image}
              alt={projectsList[activeProject].title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover transition-transform duration-[3s] ease-out scale-[1.04] group-hover:scale-100"
            />
            {/* Soft dark vignettes and gold borders */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/20"></div>
            
            {/* Visual Crosshair Details */}
            <div className="absolute top-6 left-6 z-10 bg-ink/70 px-4 py-2 border border-outline/25 text-[8px] font-sans tracking-[0.3em] text-cream/80 uppercase">
              Project Coordinates: 43.73° N, 7.42° E
            </div>
          </div>

          {/* Right Column: Metrics & Specifics Ledger */}
          <div className="lg:col-span-4 flex flex-col justify-between text-left h-full">
            <div>
              {/* Project Subtitle */}
              <span className="text-[9px] tracking-[0.3em] text-gold font-sans font-semibold uppercase mb-3 block">
                {projectsList[activeProject].subtitle}
              </span>
              
              {/* Project Title */}
              <h3 className="text-3xl md:text-4xl text-cream font-serif mb-6">
                {projectsList[activeProject].title}
              </h3>
              
              {/* Project Description */}
              <p className="text-xs md:text-sm text-cream/70 font-sans font-light tracking-widest leading-relaxed mb-8">
                {projectsList[activeProject].description}
              </p>
            </div>

            {/* Technical Specification Grid */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-4 border-t border-outline/30 pt-8 mt-4">
              <div>
                <span className="text-[8px] tracking-[0.25em] text-cream/45 uppercase block mb-1">
                  Enclosed Volume
                </span>
                <span className="text-xs text-cream font-sans font-semibold tracking-wider">
                  {projectsList[activeProject].metrics.volume}
                </span>
              </div>
              <div>
                <span className="text-[8px] tracking-[0.25em] text-cream/45 uppercase block mb-1">
                  Absolute Altitude
                </span>
                <span className="text-xs text-cream font-sans font-semibold tracking-wider">
                  {projectsList[activeProject].metrics.altitude}
                </span>
              </div>
              <div>
                <span className="text-[8px] tracking-[0.25em] text-cream/45 uppercase block mb-1">
                  Structural Form
                </span>
                <span className="text-xs text-cream font-sans font-semibold tracking-wider">
                  {projectsList[activeProject].metrics.structural}
                </span>
              </div>
              <div>
                <span className="text-[8px] tracking-[0.25em] text-cream/45 uppercase block mb-1">
                  Primary Aquatics
                </span>
                <span className="text-xs text-cream font-sans font-semibold tracking-wider">
                  {projectsList[activeProject].metrics.pool}
                </span>
              </div>
            </div>
            
            {/* View Brochure CTA */}
            <div className="mt-10">
              <button
                onClick={() => alert("Digital Ledger download initiated. Connection encrypted.")}
                className="w-full text-center border border-gold hover:bg-gold hover:text-ink text-gold font-sans font-bold text-[10px] tracking-[0.2em] uppercase py-4 transition-all duration-300"
              >
                Request Architectural Spec Book
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
