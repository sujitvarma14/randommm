"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

export default function PrivateAccess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      id="private-access"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-ink select-none py-20 cursor-none"
      style={{
        "--mouse-x": `${mousePos.x}%`,
        "--mouse-y": `${mousePos.y}%`,
      } as React.CSSProperties}
    >
      {/* Background Mansion Image (fully colored & clear) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/private-mansion.png"
          alt="Govinda Properties Private Mansion Compound"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-80 transition-transform duration-[2s] ease-out scale-[1.03]"
        />
      </div>

      {/* Spotlight Mask (covers the image with ink-black, leaving only a radial cursor cutout visible) */}
      <div
        className={`absolute inset-0 z-10 spotlight-mask pointer-events-none transition-opacity duration-700 ${
          isHovered ? "opacity-100" : "opacity-95"
        }`}
      ></div>

      {/* Flashlight Cursor Halo Graphic */}
      {isHovered && (
        <div
          className="absolute z-20 pointer-events-none w-[440px] h-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15 bg-gradient-radial from-gold/5 to-transparent blur-md"
          style={{
            left: `${mousePos.x}%`,
            top: `${mousePos.y}%`,
          }}
        ></div>
      )}

      {/* Text Content Grid Overlay */}
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-35 pointer-events-auto">
        <div className="max-w-3xl ml-0 mr-auto text-left bg-ink/30 p-8 md:p-12 backdrop-blur-sm border border-outline/10">
          {/* Section Indicator */}
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-gold"></span>
            <span className="text-[9px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
              Off-Market Acquisitions
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-cream font-serif mb-6 leading-tight">
            THE PRIVATE <br />
            <span className="italic font-light">REGISTRY</span>
          </h2>

          {/* Body Text */}
          <p className="text-xs md:text-sm text-cream/70 font-sans font-light tracking-widest leading-relaxed mb-10 max-w-xl">
            Some masterpieces exist outside public records. Our Private Registry represents an exclusive portfolio of off-market architectural monoliths, high-altitude retreats, and historic oceanfront estates reserved solely for qualified acquisition collectors.
          </p>

          {/* CTA & Private Key Field */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch max-w-md">
            <input
              type="text"
              placeholder="ENTER SECURE ACCESS KEY"
              className="bg-ink/80 border border-outline/50 px-5 py-4 text-[10px] tracking-[0.3em] font-sans text-cream rounded-none focus:outline-none focus:border-gold placeholder:text-cream/30 uppercase flex-1"
            />
            <button
              onClick={() => alert("Verification initiated. Connection encrypted.")}
              className="bg-gold hover:bg-gold/90 text-ink font-sans font-bold text-[10px] tracking-[0.2em] px-8 py-4 rounded-none transition-all duration-300 active:scale-95 uppercase shadow-md hover:shadow-lg"
            >
              Authenticate
            </button>
          </div>

          {/* Encrypted Connection Note */}
          <div className="mt-8 flex items-center gap-2 text-cream/40">
            <span className="material-symbols-outlined text-xs text-gold">lock</span>
            <span className="text-[8px] tracking-[0.3em] font-sans uppercase">
              256-bit military-grade encryption established.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
