"use client";

import React from "react";
import Image from "next/image";

export default function Testimonials() {
  const reviews = [
    {
      name: "Ananya Sharma",
      role: "Hyderabad Local",
      text: "The team at Trident Kukatpally is exceptional. From the reception to the dentists, everyone is professional and caring. My smile makeover was painless and better than I ever expected!",
      stars: 5,
    },
    {
      name: "Rajesh Kumar",
      role: "IT Professional",
      text: "I was extremely anxious about my root canal, but Dr. Abhinav made it feel like a breeze. The advanced 3D scanning and diagnostics they used made me feel very safe and assured.",
      stars: 5,
    }
  ];

  return (
    <section id="testimonials" className="py-section-gap bg-primary-container text-white transition-colors duration-300">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Reviews List */}
          <div className="space-y-8">
            <h2 className="font-extrabold text-3xl md:text-4xl mb-4 leading-tight tracking-tight">
              What Our Patients Say About TRIDENT
            </h2>
            <p className="font-medium text-sm md:text-base text-slate-300 mb-8 max-w-lg leading-relaxed">
              We take pride in delivering pain-free, comfortable treatments. Read through reviews from our satisfied local patients in Hyderabad.
            </p>

            <div className="grid grid-cols-1 gap-6">
              {reviews.map((rev, idx) => (
                <div
                  key={idx}
                  className="glass-card p-8 md:p-10 rounded-3xl text-on-background relative overflow-hidden shadow-lg"
                >
                  <span className="material-symbols-outlined text-secondary text-[64px] absolute -right-2 -top-2 opacity-15 pointer-events-none">
                    format_quote
                  </span>

                  {/* Stars */}
                  <div className="flex text-secondary mb-4">
                    {[...Array(rev.stars)].map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="font-medium text-base md:text-lg mb-6 italic text-primary dark:text-white leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>

                  {/* Patient Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary-container text-secondary flex items-center justify-center font-bold text-sm">
                      {rev.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-primary dark:text-white">{rev.name}</p>
                      <p className="font-semibold text-xs text-on-surface-variant dark:text-slate-300">{rev.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image & Satisfaction Metrics */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-md aspect-square rounded-[40px] overflow-hidden shadow-2xl relative border border-secondary/15">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZoNpCePqdJDDyJbkNxxFv36X2pEQspH1ifYR3bADwAi97z3ydmgX8XPZkO4xBdLow-lbwf8eRphqdkhFEHK7zJVkxrezs8yFWmNsJ-sdPhYey1gVaxHtgDUt9s9p17zn7G4QCiqHd4DxFaPGHnhfbDqSknNQcR4iFKTvf15750TZ7apjqEiKplHge5bvLJmb_9SjICxoQVZqXqQ8SkkK9lsMnGFR22DQ6PFpt9M7hH8GfYpchUjWsz8ok_exMnjBYBVVXJzD51ZBQ"
                alt="Happy dental patient with radiant smile"
                fill
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover"
              />
            </div>

            {/* Float badge */}
            <div className="absolute -bottom-6 -left-6 glass-card p-6 md:p-8 rounded-2xl shadow-xl max-w-[240px] text-on-background">
              <p className="text-secondary font-extrabold text-3xl md:text-4xl mb-1">98%</p>
              <p className="font-semibold text-xs text-on-surface-variant dark:text-slate-200 leading-normal">
                Patient satisfaction rate across all cosmetic and preventative dental treatments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
