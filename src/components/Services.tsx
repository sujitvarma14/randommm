"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Services() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const servicesList = [
    {
      id: "buy",
      index: "01",
      action: "Find & Buy",
      title: "PROPERTY BUYING & LOANS",
      image: "/images/services/buy.png",
      details: [
        "Buying agent & First-time home buyer services",
        "Luxury properties / Luxury property buying and sales",
        "Property buying and sales / Property investing",
        "Property exchanges & Loans assistance",
      ],
      description:
        "Guiding you in finding, evaluating, and purchasing your ideal residential, commercial, or luxury properties across Hyderabad with expert financial and loans coordination.",
      cta: "Request Buyer Consultation",
    },
    {
      id: "sell",
      index: "02",
      action: "Sell & Develop",
      title: "SALES & DEVELOPMENT",
      image: "/images/services/sell.png",
      details: [
        "Seller's agent services & Property sales management",
        "Building lot sales & Warehouse property sales",
        "New construction sales & New construction services",
        "Property development & Project management",
        "Brokerage & Bill for reimbursement facilitation",
      ],
      description:
        "Maximizing the value of your assets. From warehouse property sales to new construction project management, we represent your interest with total professionalism.",
      cta: "List Your Property",
    },
    {
      id: "rent",
      index: "03",
      action: "Lease & Manage",
      title: "RENTALS & MANAGEMENT",
      image: "/images/services/rent.png",
      details: [
        "Property rentals & Furnished property rentals",
        "Short-term property rentals & Vacation properties",
        "Property management & New construction leasing",
        "Online service portal & Remote listing management",
      ],
      description:
        "Complete, hassle-free property management. We coordinate furnished rentals, seasonal vacation properties, and short-term leases to ensure consistent, premium returns.",
      cta: "View Rental Registry",
    },
  ];

  return (
    <section id="services" className="py-24 bg-ink border-t border-outline/20">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop text-center">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-20 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-gold"></span>
            <span className="text-[10px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
              Bespoke Systems
            </span>
            <span className="w-6 h-[1px] bg-gold"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-cream font-serif mb-6 leading-tight">
            CLIENT SERVICES & <br />
            <span className="italic font-light">ADVISORY</span>
          </h2>
          <p className="text-xs md:text-sm text-cream/60 font-sans font-light tracking-widest leading-relaxed max-w-lg">
            Helping you find, buy, rent, and manage premium residential, land, and commercial developments across Gachibowli, Kondapur, and wider Hyderabad.
          </p>
        </div>

        {/* Horizontal Accordion Columns Container */}
        <div className="flex flex-col lg:flex-row h-[700px] w-full gap-4 overflow-hidden select-none">
          {servicesList.map((service, idx) => {
            const isHovered = hoveredIdx === idx;
            const isAnyHovered = hoveredIdx !== null;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`accordion-column relative h-full flex flex-col justify-end p-8 border border-outline/10 overflow-hidden cursor-pointer bg-surface ${
                  isHovered
                    ? "lg:flex-[2.5]"
                    : isAnyHovered
                    ? "lg:flex-[0.7] opacity-50"
                    : "lg:flex-[1]"
                }`}
              >
                {/* Background Image (Revealed on hover with fade-in and scale zoom effect) */}
                <div
                  className={`absolute inset-0 z-0 transition-all duration-1000 ${
                    isHovered ? "opacity-40 scale-100" : "opacity-0 scale-[1.08]"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  {/* Heavy dark vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20"></div>
                </div>

                {/* Left/Right decorative thin borders for expanded state */}
                {isHovered && (
                  <div className="absolute inset-y-0 left-0 w-[1px] bg-gold/30"></div>
                )}

                {/* Column Content */}
                <div className="relative z-10 flex flex-col justify-between h-full text-left">
                  {/* Top Bar: Index & Short Action Label */}
                  <div className="flex justify-between items-center border-b border-outline/25 pb-4">
                    <span className="font-serif text-sm text-gold tracking-wider">
                      {service.index}
                    </span>
                    <span className="text-[8px] tracking-[0.3em] font-sans text-cream/40 uppercase font-bold">
                      // {service.action}
                    </span>
                  </div>

                  {/* Center/Bottom Content */}
                  <div className="mt-auto space-y-6">
                    {/* Header */}
                    <h3 className="text-xl md:text-2xl text-cream font-serif tracking-wider">
                      {service.title}
                    </h3>

                    {/* Expandable/Visible Content based on hover */}
                    <div
                      className={`transition-all duration-700 ease-out-expo overflow-hidden ${
                        isHovered || !isAnyHovered
                          ? "max-h-80 opacity-100"
                          : "lg:max-h-0 lg:opacity-0"
                      }`}
                    >
                      {/* Short Description */}
                      <p className="text-[11px] text-cream/70 font-sans font-light tracking-widest leading-relaxed mb-6 max-w-md">
                        {service.description}
                      </p>

                      {/* Bullet Specifications */}
                      {isHovered && (
                        <ul className="space-y-3 mb-8">
                          {service.details.map((detail, dIdx) => (
                            <li
                              key={dIdx}
                              className="flex items-start gap-3 text-[10px] text-cream/80 tracking-widest font-sans font-light animate-fade-in"
                              style={{ animationDelay: `${dIdx * 0.15}s` }}
                            >
                              <span className="text-gold text-[12px]">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* CTA Button */}
                      {isHovered && (
                        <button
                          onClick={() => alert(`Connecting with Govinda Properties ${service.action} Private Desk.`)}
                          className="w-full text-center bg-gold text-ink font-sans font-bold text-[9px] tracking-[0.25em] uppercase py-4 transition-all duration-300 active:scale-95 shadow-md hover:shadow-lg"
                        >
                          {service.cta}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Idle scroll helper text when NOT expanded */}
                {!isHovered && !isAnyHovered && (
                  <div className="absolute bottom-8 right-8 z-15 text-[8px] tracking-[0.3em] font-sans text-gold uppercase opacity-0 group-hover:opacity-100 lg:block hidden">
                    Expand Details
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
