"use client";

import React from "react";
import Image from "next/image";

export default function Footer() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="w-full pt-20 pb-12 bg-[#0e0b08] text-cream border-t border-outline/25 transition-colors duration-300">
      <div className="px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Brand Info (Wordmark & Description) */}
          <div className="md:col-span-4 space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="relative h-7 w-7">
                <Image
                  src="/icons/logo-aureon-mark.svg"
                  alt="Govinda Properties Mark"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="relative h-5 w-28">
                <Image
                  src="/icons/logo-aureon.svg"
                  alt="Govinda Properties Wordmark"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>
            <p className="text-[11px] font-sans font-light tracking-widest text-cream/50 max-w-xs leading-relaxed">
              A trusted real estate agency helping you find, buy, rent, and manage properties across Hyderabad — with a personal touch and professional guidance every step of the way.
            </p>
          </div>

          {/* Quick Links Sitemap */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-gold">
              Sitemap Ledger
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home Base", href: "#home" },
                { label: "Anthology Projects", href: "#anthology" },
                { label: "Signature Amenities", href: "#amenities" },
                { label: "Material Swatches", href: "#materiality" },
                { label: "Client Services", href: "#services" },
                { label: "Concierge Registry", href: "#concierge" }
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-[10px] font-sans font-medium tracking-widest text-cream/60 hover:text-gold transition-colors duration-200 uppercase"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location details */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-gold">
              Hyderabad Desk
            </h4>
            <p className="text-[11px] font-sans font-light text-cream/55 leading-relaxed tracking-wider">
              Block-A 1, Prajapati House, 57/A/308,<br />
              Kondapur, Sri Ram Nagar, Gachibowli,<br />
              Hyderabad, Telangana – 500084
            </p>
            <p className="text-[9px] font-sans tracking-[0.2em] font-bold text-gold flex items-center gap-1.5 pt-2 uppercase">
              Secure Line // contact@govindaproperties.com
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-outline/25" />

        {/* Copyright & Legal Covenants */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-cream/40 font-sans text-[8px] tracking-[0.25em] uppercase">
          <p>© {new Date().getFullYear()} GOVINDA PROPERTIES. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <span className="text-outline/40">|</span>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <span className="text-outline/40">|</span>
            <a href="#" className="hover:text-gold transition-colors">Agency Code</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
