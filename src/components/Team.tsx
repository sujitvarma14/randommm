"use client";

import React from "react";

interface Doctor {
  name: string;
  role: string;
  specialty: string;
  education: string;
  experience: string;
  avatarChar: string;
  colorClass: string;
}

export default function Team() {
  const doctors: Doctor[] = [
    {
      name: "Dr. Sireesha",
      role: "Chief Orthodontist",
      specialty: "Invisalign Certified, Dentofacial Orthopedics",
      education: "M.D.S. (Orthodontics)",
      experience: "12+ Years Experience",
      avatarChar: "S",
      colorClass: "bg-secondary-container text-secondary"
    },
    {
      name: "Dr. Abhinav",
      role: "Implantologist & Prosthodontist",
      specialty: "Digital Guided Implants, Full Mouth Reconstruction",
      education: "M.D.S. (Prosthodontics)",
      experience: "10+ Years Experience",
      avatarChar: "A",
      colorClass: "bg-primary-container text-secondary-fixed"
    },
    {
      name: "Dr. Niharika",
      role: "Cosmetic & General Dentist",
      specialty: "Smile Design, Porcelain Veneers, Root Canals",
      education: "B.D.S., Cosmetic Dentistry Fellow",
      experience: "8+ Years Experience",
      avatarChar: "N",
      colorClass: "bg-teal-100 text-teal-800"
    }
  ];

  return (
    <section id="team" className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-extrabold text-3xl md:text-4xl text-primary mb-4 tracking-tight">
            Meet Our Specialists
          </h2>
          <p className="font-medium text-sm md:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
            Our team of highly qualified, compassionate dentists combines years of clinical expertise with advanced technology.
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {doctors.map((doc, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-surface-container-lowest rounded-3xl p-8 hover:shadow-xl transition-all duration-300 border border-secondary/5 flex flex-col justify-between group"
            >
              <div>
                {/* Doctor Avatar Placeholder */}
                <div className={`w-20 h-20 rounded-3xl ${doc.colorClass} flex items-center justify-center font-extrabold text-3xl mb-6 shadow-sm group-hover:scale-105 duration-300 transition-transform`}>
                  {doc.avatarChar}
                </div>

                {/* Info */}
                <span className="inline-block bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-xs font-bold mb-3 uppercase tracking-wider">
                  {doc.role}
                </span>
                <h3 className="font-bold text-xl text-primary mb-1">{doc.name}</h3>
                <p className="text-secondary font-semibold text-xs mb-4">{doc.education}</p>

                <div className="h-[1px] bg-outline-variant/30 my-4" />

                <p className="font-medium text-sm text-on-surface-variant mb-2 leading-relaxed">
                  <span className="font-bold text-on-surface">Focus: </span>
                  {doc.specialty}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs font-semibold text-on-surface-variant">
                <span className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-secondary text-sm">schedule</span>
                  {doc.experience}
                </span>
                <button
                  onClick={() => {
                    const target = document.querySelector("#booking");
                    if (target) {
                      const offset = target.getBoundingClientRect().top + window.pageYOffset - 64;
                      window.scrollTo({ top: offset, behavior: "smooth" });
                    }
                  }}
                  className="text-secondary hover:text-secondary/80 flex items-center gap-1 font-bold cursor-pointer hover:gap-2 transition-all"
                >
                  Book Consult <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
