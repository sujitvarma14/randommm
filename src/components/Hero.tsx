"use client";

import React from "react";
import Image from "next/image";

export default function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 64;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background operatory image with soft navy gradient overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrC8TFMrjpweee_su6E51Haw_RjRHG7qPgRepoxWxT8uJ2mQhCBbifMAh-TJBjCrfVpc17eZI1QsoLw_OGfRag69Was-JzjyZz4nsmP7jpwHQKK4apKS-WRb8Pm7tZ7EOPvozftc7srISxbFZEux0MtpflxGhRWialVBu2oa4YlUhLsUoUAwF89-pnBkxPimrANna6-UW8Vqm3jDJovwxvdxjMmPRfbfAsU2sfm6BeY2-huqBG5gVukzlgtK5uLuRdSQLycrTWfcPR"
          alt="Trident Dental Operatory Clinic Room"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 md:via-background/70 to-transparent"></div>
      </div>

      {/* Main Hero Container */}
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-10 py-section-gap">
        <div className="max-w-2xl">
          {/* Heading */}
          <h1 className="font-extrabold text-4xl md:text-5xl lg:text-6xl text-primary mb-6 leading-tight tracking-tight">
            Advanced Care for a <br />
            <span className="text-secondary bg-gradient-to-r from-secondary to-secondary/80 bg-clip-text">
              Radiant Smile
            </span>
          </h1>

          {/* Body Text */}
          <p className="font-medium text-base md:text-lg text-on-surface-variant/90 mb-10 max-w-lg leading-relaxed">
            Experience world-class dental treatments using state-of-the-art technology in a comfortable, patient-focused environment.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            <button
              onClick={(e) => handleScroll(e, "#booking")}
              className="bg-secondary hover:bg-secondary/90 text-white px-8 py-4 rounded-xl font-bold text-sm text-center transition-all active:scale-95 cursor-pointer shadow-md flex items-center justify-center min-w-[200px]"
            >
              Book Appointment
            </button>
            <button
              onClick={(e) => handleScroll(e, "#services")}
              className="border-2 border-primary text-primary hover:bg-surface-container/50 px-8 py-4 rounded-xl font-bold text-sm text-center transition-all cursor-pointer flex items-center justify-center min-w-[160px]"
            >
              Our Services
            </button>
          </div>

          {/* Trust Metrics Bar */}
          <div className="mt-16 flex flex-wrap gap-8 items-center border-t border-outline-variant/30 pt-8">
            {/* Happy Patients */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-background bg-slate-300 overflow-hidden relative shadow-sm">
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">A</div>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-slate-400 overflow-hidden relative shadow-sm">
                  <div className="absolute inset-0 bg-secondary/20 flex items-center justify-center text-xs font-bold text-secondary">R</div>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background bg-slate-500 overflow-hidden relative shadow-sm">
                  <div className="absolute inset-0 bg-teal-100 flex items-center justify-center text-xs font-bold text-teal-800">S</div>
                </div>
              </div>
              <div>
                <div className="flex gap-0.5 text-amber-500 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <p className="font-semibold text-xs text-on-surface-variant leading-none">
                  500+ Happy Patients
                </p>
              </div>
            </div>

            <div className="h-10 w-[1px] bg-outline-variant/50 hidden md:block"></div>

            {/* Years of Excellence */}
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-2xl text-primary">15+</span>
              <span className="font-semibold text-xs text-on-surface-variant leading-tight">
                Years of<br />Excellence
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
