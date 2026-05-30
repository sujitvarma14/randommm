"use client";

import React, { useState } from "react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconType: "general" | "cosmetic" | "ortho" | "diagnostic";
  details: string[];
  benefits: string[];
  duration: string;
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const servicesList: ServiceItem[] = [
    {
      id: "general",
      title: "General Dentistry",
      description: "Routine checkups, cleanings, and preventative care to keep your smile healthy and strong throughout the year.",
      iconType: "general",
      details: [
        "Comprehensive oral examinations",
        "Professional dental cleanings (scaling and polishing)",
        "Fluoride treatments for cavity prevention",
        "Dental sealants to protect chewing surfaces",
        "Fillings (composite and amalgam) for decay restoration"
      ],
      benefits: [
        "Prevents major dental problems through early detection",
        "Removes plaque, tartar, and surface stains",
        "Maintains overall oral hygiene and fresh breath"
      ],
      duration: "45 - 60 mins"
    },
    {
      id: "cosmetic",
      title: "Cosmetic Dentistry",
      description: "Whitening, veneers, and smile makeovers tailored to your unique facial features.",
      iconType: "cosmetic",
      details: [
        "Professional in-office teeth whitening",
        "Custom porcelain and composite veneers",
        "Dental bonding for chip repairs",
        "Complete smile design and makeovers",
        "Gum contouring and reshaping"
      ],
      benefits: [
        "Significantly boosts self-confidence and self-esteem",
        "Corrects discolored, chipped, or misaligned teeth",
        "Creates a harmonious, natural-looking smile"
      ],
      duration: "1 - 2 hours per session"
    },
    {
      id: "ortho",
      title: "Orthodontics",
      description: "Invisible aligners and modern braces for perfectly aligned smiles across all ages.",
      iconType: "ortho",
      details: [
        "Clear invisible aligners (Invisalign & premium alternatives)",
        "Traditional ceramic and metal braces",
        "Early orthodontic interceptive care",
        "Retainers and post-treatment stabilization",
        "Bite correction and alignment planning"
      ],
      benefits: [
        "Improves chewing, speech, and jaw alignment",
        "Easier to clean aligned teeth, reducing decay risk",
        "Highly aesthetic options with clear aligners"
      ],
      duration: "12 - 24 months plan"
    },
    {
      id: "diagnostic",
      title: "Advanced Diagnostics",
      description: "Digital X-rays and 3D imaging for 100% accurate diagnosis and treatment planning.",
      iconType: "diagnostic",
      details: [
        "Low-radiation digital dental X-rays",
        "Cone Beam Computed Tomography (CBCT) 3D jaw scans",
        "Intraoral 3D camera digital impressions",
        "Digital guided implant planning",
        "Computer-aided decay detection systems"
      ],
      benefits: [
        "Saves time with instant digital imaging",
        "Reduces radiation exposure by up to 90% compared to traditional film",
        "Enables extremely precise, personalized treatment outlines"
      ],
      duration: "15 - 30 mins"
    }
  ];

  // Helper component to render inline SVG icons consistently
  const renderSVGIcon = (type: "general" | "cosmetic" | "ortho" | "diagnostic", sizeClass = "w-6 h-6") => {
    switch (type) {
      case "general":
        return (
          <svg className={sizeClass} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        );
      case "cosmetic":
        return (
          <svg className={sizeClass} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        );
      case "ortho":
        return (
          <svg className={sizeClass} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        );
      case "diagnostic":
        return (
          <svg className={sizeClass} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        );
    }
  };

  return (
    <section id="services" className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-extrabold text-3xl md:text-4xl text-primary mb-4 tracking-tight">
            Our Specialized Services
          </h2>
          <p className="font-medium text-sm md:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
            Precision-driven dentistry designed for your comfort and long-term oral health.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* General Dentistry - Bento Card 8cols */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-3xl bg-surface-container-low p-8 md:p-10 hover:shadow-xl transition-all duration-300 border border-secondary/5 flex flex-col justify-between">
            <div className="flex flex-col h-full justify-between relative z-10">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-surface-container flex items-center justify-center text-secondary shadow-sm">
                  {renderSVGIcon("general", "w-7 h-7")}
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-2xl text-primary">General Dentistry</h3>
                  <p className="font-medium text-sm md:text-base text-on-surface-variant max-w-md leading-relaxed">
                    Routine checkups, cleanings, and preventative care to keep your smile healthy and strong throughout the year.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedService(servicesList[0])}
                className="mt-8 text-secondary font-bold flex items-center gap-2 hover:gap-3 transition-all cursor-pointer text-sm w-fit group/btn"
              >
                <span>Explore General Care</span>
                <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
            {/* SVG background graphic */}
            <div className="absolute right-4 bottom-4 w-1/3 h-2/3 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none hidden sm:block">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-full h-full fill-primary">
                <path d="M50 10 C30 10 20 30 20 50 C20 70 35 90 50 90 C65 90 80 70 80 50 C80 30 70 10 50 10" />
              </svg>
            </div>
          </div>

          {/* Cosmetic - Bento Card 4cols */}
          <div className="md:col-span-4 bg-primary text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between hover:shadow-xl transition-all duration-300 border border-secondary/5">
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-primary-container text-secondary flex items-center justify-center">
                {renderSVGIcon("cosmetic", "w-7 h-7")}
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-2xl text-white">Cosmetic Dentistry</h3>
                <p className="font-medium text-sm text-surface-container leading-relaxed">
                  Whitening, veneers, and smile makeovers tailored to your unique facial features.
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedService(servicesList[1])}
              className="mt-8 inline-block w-fit bg-secondary text-white px-5 py-2.5 rounded-xl font-bold text-xs hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-sm text-center"
            >
              View Treatments
            </button>
          </div>

          {/* Orthodontics - Bento Card 4cols */}
          <div className="md:col-span-4 bg-surface-container-high rounded-3xl p-8 md:p-10 flex flex-col justify-between hover:shadow-xl transition-all duration-300 border border-secondary/5">
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-surface-container flex items-center justify-center text-secondary shadow-sm">
                {renderSVGIcon("ortho", "w-7 h-7")}
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-2xl text-primary">Orthodontics</h3>
                <p className="font-medium text-sm text-on-surface-variant leading-relaxed">
                  Invisible aligners and modern braces for perfectly aligned smiles across all ages.
                </p>
              </div>
              <ul className="space-y-2.5 pt-2">
                <li className="flex items-center gap-2 font-semibold text-xs text-on-surface">
                  <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Clear Aligners</span>
                </li>
                <li className="flex items-center gap-2 font-semibold text-xs text-on-surface">
                  <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Invisible Braces</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setSelectedService(servicesList[2])}
              className="mt-8 text-secondary font-bold flex items-center gap-2 hover:gap-3 transition-all cursor-pointer text-sm w-fit group/btn"
            >
              <span>Learn More</span>
              <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* Advanced Tech - Bento Card 8cols */}
          <div className="md:col-span-8 bg-surface-container-highest rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center hover:shadow-xl transition-all duration-300 border border-secondary/5 justify-between">
            <div className="flex-1 space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-surface-container flex items-center justify-center text-secondary shadow-sm">
                {renderSVGIcon("diagnostic", "w-7 h-7")}
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-2xl text-primary">Advanced Diagnostics</h3>
                <p className="font-medium text-sm md:text-base text-on-surface-variant leading-relaxed">
                  We utilize digital X-rays and CBCT 3D scans for 100% accurate diagnosis and custom dental implants mapping.
                </p>
              </div>
              <button
                onClick={() => setSelectedService(servicesList[3])}
                className="text-secondary font-bold flex items-center gap-2 hover:gap-3 transition-all cursor-pointer text-sm group/btn w-fit"
              >
                <span>View Diagnostics Tech</span>
                <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
            {/* Diagram scan illustration */}
            <div className="w-full md:w-1/3 aspect-video md:aspect-square rounded-2xl overflow-hidden shadow-md bg-primary flex items-center justify-center relative p-4 group-hover:scale-[1.02] duration-300 transition-transform select-none">
              <div className="text-center text-secondary-container flex flex-col items-center justify-center">
                <svg className="w-12 h-12 mb-2 animate-pulse text-secondary-container" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H17v4.24" />
                </svg>
                <p className="font-bold text-xs text-white">Jaw Scan 3D CBCT</p>
                <p className="text-[10px] text-slate-400 mt-1">High Precision Imaging</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Service Details Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-surface-container-lowest rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-outline-variant/30">
            {/* Close Button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 text-on-surface-variant hover:text-primary focus:outline-none cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-secondary-container text-secondary flex items-center justify-center shadow-sm">
                {renderSVGIcon(selectedService.iconType, "w-8 h-8")}
              </div>
              <div>
                <h3 className="font-extrabold text-2xl text-primary">{selectedService.title}</h3>
                <span className="inline-block bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-xs font-semibold mt-1">
                  Est. Duration: {selectedService.duration}
                </span>
              </div>
            </div>

            {/* Modal Content */}
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-2">Treatments Included</h4>
                <ul className="space-y-1.5">
                  {selectedService.details.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-on-surface-variant">
                      <svg className="w-4 h-4 text-secondary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-2">Key Patient Benefits</h4>
                <ul className="space-y-1.5">
                  {selectedService.benefits.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-on-surface-variant">
                      <svg className="w-4 h-4 text-secondary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal CTA */}
            <div className="mt-8 flex justify-end gap-3 border-t border-outline-variant/30 pt-6">
              <button
                onClick={() => setSelectedService(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-outline hover:bg-surface-container-low transition-all cursor-pointer"
              >
                Close Window
              </button>
              <button
                onClick={() => {
                  setSelectedService(null);
                  const target = document.querySelector("#booking");
                  if (target) {
                    const offset = target.getBoundingClientRect().top + window.pageYOffset - 64;
                    window.scrollTo({ top: offset, behavior: "smooth" });
                  }
                }}
                className="bg-secondary hover:bg-secondary/90 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                Book This Treatment
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
