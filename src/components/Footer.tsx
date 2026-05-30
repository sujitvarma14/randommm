"use client";

import React from "react";
import Image from "next/image";

export default function Footer() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <footer className="w-full pt-16 pb-12 bg-primary dark:bg-primary-container text-white border-t border-outline-variant/10 transition-colors duration-300">
      <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto flex flex-col gap-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative h-8 w-8 rounded bg-white p-1">
                <Image
                  src="/logo.svg"
                  alt="TRIDENT Logo"
                  fill
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-extrabold text-lg tracking-wider text-white">
                TRIDENT
              </span>
            </div>
            <p className="font-medium text-xs text-slate-300 max-w-xs leading-relaxed">
              Clinical precision meets empathetic dental care in Hyderabad. Experience premium pain-free tooth restorations, aligners, and aesthetic enhancements.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-widest text-secondary-container">
              Sitemap Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Our Services", href: "#services" },
                { label: "Specialist Team", href: "#team" },
                { label: "Patient Reviews", href: "#testimonials" },
                { label: "Appointment Booking", href: "#booking" }
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-xs font-semibold text-slate-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-widest text-secondary-container">
              Kukatpally Office
            </h4>
            <p className="text-xs font-semibold text-slate-300 leading-relaxed">
              Trident Advanced Dental Care Clinic,<br />
              Kukatpally Housing Board Colony, Kukatpally,<br />
              Hyderabad, Telangana - 500072
            </p>
            <p className="text-xs font-bold text-slate-300 flex items-center gap-1.5 pt-2">
              <span className="material-symbols-outlined text-sm text-secondary">mail</span>
              contact@tridentdental.com
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-slate-800" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 font-semibold text-[10px]">
          <p>© {new Date().getFullYear()} Trident Advanced Dental Care. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Dental Council Code</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
