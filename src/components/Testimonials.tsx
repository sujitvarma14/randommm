"use client";

import React from "react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Residential Tenant",
      role: "Sri Ram Nagar Flat Occupant",
      text: "Very helpful and professional person who has some very good properties lined up! Prashant will help you with any issue even after you occupy the flat.",
      location: "Verified Tenant",
    },
    {
      name: "Happy Flat Hunter",
      role: "Gachibowli Property Owner",
      text: "Great experience. Prashant helped us a lot while searching for a flat. Found us a good flat in our budget. Very helpful and a nice person.",
      location: "Budget Secured",
    },
    {
      name: "Rented Home Client",
      role: "Kondapur Resident",
      text: "I recently rented a home through them and had a great experience. The team was professional and helpful throughout the process. The property was as described and well-maintained.",
      location: "Highly Recommended",
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#120f0c] text-cream border-t border-outline/20">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Title Block & Narrative */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1px] bg-gold"></span>
              <span className="text-[10px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
                Client Chronicles
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-cream font-serif leading-tight">
              CLIENT <br />
              <span className="italic font-light">CHRONICLES</span>
            </h2>
            
            <p className="text-xs md:text-sm text-cream/60 font-sans font-light tracking-widest leading-relaxed max-w-md">
              Read directly from clients who found, bought, and rented their homes with the personal touch and professional guidance of Prashant and the Govinda Properties team.
            </p>

            {/* Satisfaction Metric Stat Block */}
            <div className="bg-surface border border-outline/20 p-8 rounded-none max-w-xs mt-10">
              <p className="text-gold font-serif text-4xl md:text-5xl mb-2">4.7 ★</p>
              <p className="font-sans font-light text-[9px] tracking-[0.25em] text-cream/50 leading-relaxed uppercase">
                Based on 63 Google Reviews from verified flat hunters and property owners in Hyderabad.
              </p>
            </div>
          </div>

          {/* Right Column: Review quote list */}
          <div className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-1 gap-8">
              {reviews.map((rev, idx) => (
                <div
                  key={idx}
                  className="bg-ink p-8 md:p-10 border border-outline/25 rounded-none relative overflow-hidden text-left hover:border-gold/30 transition-colors duration-500"
                >
                  {/* Gold Diamond Rating Dividers */}
                  <div className="flex items-center gap-1.5 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-gold text-[10px]">♦</span>
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-sm md:text-base font-serif italic text-cream/90 leading-relaxed mb-8">
                    &ldquo;{rev.text}&rdquo;
                  </p>

                  {/* Patient Info */}
                  <div className="flex items-center justify-between border-t border-outline/10 pt-6">
                    <div className="flex items-center gap-4">
                      {/* Initials avatar */}
                      <div className="w-9 h-9 border border-gold/45 text-gold flex items-center justify-center font-serif text-xs">
                        {rev.name.split(" ").map(n => n.charAt(0)).join("")}
                      </div>
                      <div>
                        <p className="font-serif text-sm text-cream">{rev.name}</p>
                        <p className="text-[9px] font-sans font-medium tracking-[0.2em] text-cream/40 uppercase">
                          {rev.role}
                        </p>
                      </div>
                    </div>
                    
                    <span className="text-[8px] font-sans tracking-[0.3em] text-gold uppercase bg-gold/5 px-3 py-1.5 border border-gold/15">
                      {rev.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
