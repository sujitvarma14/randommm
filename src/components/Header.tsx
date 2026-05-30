"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Our Team", href: "#team" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Contact & FAQs", href: "#contact" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 64; // 16rem = 64px height of header
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/90 dark:bg-surface-container-highest/90 backdrop-blur-md shadow-sm flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 transition-colors duration-300">
      {/* Brand logo & name */}
      <a href="#home" onClick={(e) => handleScroll(e, "#home")} className="flex items-center gap-2 group">
        <div className="relative h-10 w-10 overflow-hidden rounded-md transition-transform group-hover:scale-105">
          <Image
            src="/logo.svg"
            alt="TRIDENT Logo"
            fill
            className="object-contain"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-primary font-bold text-lg leading-tight tracking-wider">
            TRIDENT
          </span>
          <span className="text-secondary font-semibold text-xs tracking-widest uppercase">
            Advanced Dental
          </span>
        </div>
      </a>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleScroll(e, link.href)}
            className="text-on-background/80 hover:text-secondary font-medium text-sm transition-colors duration-200"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Header CTA Button */}
      <div className="hidden md:flex items-center">
        <a
          href="#booking"
          onClick={(e) => handleScroll(e, "#booking")}
          className="bg-secondary hover:bg-secondary/90 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          Book Appointment
        </a>
      </div>

      {/* Mobile Burger Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex items-center justify-center p-2 text-on-background/80 hover:text-secondary focus:outline-none"
        aria-label="Toggle menu"
      >
        <span className="material-symbols-outlined text-2xl">
          {isOpen ? "close" : "menu"}
        </span>
      </button>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-surface-container-lowest border-b border-outline-variant shadow-lg md:hidden animate-fade-in">
          <nav className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-on-background/90 hover:text-secondary font-semibold text-base py-2 border-b border-outline-variant/30 last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={(e) => handleScroll(e, "#booking")}
              className="bg-secondary hover:bg-secondary/90 text-white font-semibold text-center text-sm py-3 rounded-lg mt-2 transition-all shadow-md"
            >
              Book Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
