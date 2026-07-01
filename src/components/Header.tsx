"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Anthology", href: "#anthology" },
    { label: "Amenities", href: "#amenities" },
    { label: "Materiality", href: "#materiality" },
    { label: "Services", href: "#services" },
    { label: "Concierge", href: "#concierge" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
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
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 h-20 flex justify-between items-center px-margin-mobile md:px-margin-desktop ${
        isScrolled
          ? "bg-ink/80 backdrop-blur-xl border-b border-outline/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Brand logo & name */}
      <a href="#home" onClick={(e) => handleScroll(e, "#home")} className="flex items-center gap-4 group">
        <div className="relative h-9 w-9 overflow-hidden transition-transform duration-500 group-hover:rotate-180">
          <Image
            src="/icons/logo-aureon-mark.svg"
            alt="Govinda Properties Logo Mark"
            fill
            priority
            className="object-contain"
          />
        </div>
        <div className="relative h-6 w-32 md:w-36 transition-opacity duration-300">
          <Image
            src="/icons/logo-aureon.svg"
            alt="Govinda Properties"
            fill
            priority
            className="object-contain object-left"
          />
        </div>
      </a>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:flex items-center gap-10">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleScroll(e, link.href)}
            className="text-cream/70 hover:text-gold font-sans font-medium text-xs tracking-[0.2em] uppercase transition-all duration-300 relative py-2 group"
          >
            {link.label}
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </nav>

      {/* Header CTA Button */}
      <div className="hidden lg:flex items-center">
        <a
          href="#concierge"
          onClick={(e) => handleScroll(e, "#concierge")}
          className="border border-gold/40 hover:border-gold hover:bg-gold/10 text-gold font-sans font-semibold text-[11px] tracking-[0.25em] uppercase px-6 py-3 rounded-none transition-all duration-500 hover:shadow-[0_0_15px_rgba(200,169,106,0.2)]"
        >
          Request Access
        </a>
      </div>

      {/* Mobile Burger Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden flex items-center justify-center p-2 text-cream hover:text-gold transition-colors"
        aria-label="Toggle menu"
      >
        <span className="material-symbols-outlined text-2xl">
          {isOpen ? "close" : "menu"}
        </span>
      </button>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-ink border-b border-outline/40 shadow-2xl lg:hidden animate-fade-in">
          <nav className="flex flex-col p-6 gap-5 bg-surface/95 backdrop-blur-2xl">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-cream/80 hover:text-gold font-sans font-semibold text-xs tracking-[0.2em] uppercase py-3 border-b border-outline/10 last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#concierge"
              onClick={(e) => handleScroll(e, "#concierge")}
              className="border border-gold/50 bg-gold/10 hover:bg-gold hover:text-ink text-gold font-sans font-bold text-center text-[10px] tracking-[0.2em] uppercase py-4 mt-3 transition-all duration-300"
            >
              Request Access
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
