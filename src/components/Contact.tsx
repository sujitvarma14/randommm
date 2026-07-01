"use client";
 
import React, { useState } from "react";
 
export default function Contact() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [tier, setTier] = useState<string>("collector");
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isSent, setIsSent] = useState<boolean>(false);
 
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !message) {
      alert("Please fill in all credentials before dispatching secure inquiry.");
      return;
    }
 
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
    }, 1200);
  };
 
  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setIsSent(false);
  };
 
  return (
    <section
      id="concierge-inquiry"
      className="py-24 bg-[#0e0b08] text-cream border-t border-outline/20"
    >
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* LEFT COLUMN: Encrypted Registry Form */}
          <div
            className="bg-surface border border-outline/25 p-8 md:p-10 flex flex-col justify-between min-h-[580px]"
          >
            {/* Header Content */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-6 h-[1px] bg-gold"></span>
                <span className="text-[9px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
                  Encrypted Dispatch
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl text-cream font-serif mb-2">
                THE CONCIERGE PIPELINE
              </h2>
              <p className="text-[10px] tracking-[0.25em] text-cream/40 font-sans uppercase">
                Securely transmit your parameters directly to Prashant at Govinda Properties.
              </p>
            </div>
 
            {/* Conditional Success or Form */}
            {isSent ? (
              <div className="flex-grow flex flex-col items-center justify-center text-center p-6 animate-fade-in">
                <div className="w-12 h-12 border border-gold text-gold rounded-none flex items-center justify-center mb-6 shadow-sm">
                  <span className="text-xl">♦</span>
                </div>
                <h3 className="font-serif text-2xl text-cream mb-4">Dispatch Transmitted</h3>
                <p className="text-xs text-cream/70 max-w-sm mb-8 leading-relaxed font-sans font-light tracking-widest">
                  Thank you, client <span className="text-gold font-bold">{name}</span>. Your parameters have been securely received by Prashant and the Govinda Properties team. We will make contact shortly.
                </p>
                <button
                  onClick={handleReset}
                  className="border border-gold hover:bg-gold hover:text-ink text-gold font-sans font-bold text-[9px] tracking-[0.2em] px-6 py-3.5 transition-all uppercase"
                >
                  Dispatch Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-grow flex flex-col justify-between space-y-6 text-left">
                <div className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label htmlFor="contact-name" className="block text-[9px] tracking-[0.25em] font-sans font-semibold text-cream/50 uppercase mb-2">
                      Full Name Credentials
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter legal identity"
                      className="w-full px-4 py-3 border border-outline/35 bg-ink text-cream text-xs font-sans tracking-widest placeholder:text-cream/20 focus:outline-none focus:border-gold rounded-none"
                    />
                  </div>
 
                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-[9px] tracking-[0.25em] font-sans font-semibold text-cream/50 uppercase mb-2">
                        Secure Digital Mail
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="client@govindaproperties.com"
                        className="w-full px-4 py-3 border border-outline/35 bg-ink text-cream text-xs font-sans tracking-widest placeholder:text-cream/20 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-[9px] tracking-[0.25em] font-sans font-semibold text-cream/50 uppercase mb-2">
                        Telephone Node
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter secure line"
                        className="w-full px-4 py-3 border border-outline/35 bg-ink text-cream text-xs font-sans tracking-widest placeholder:text-cream/20 focus:outline-none focus:border-gold rounded-none"
                      />
                    </div>
                  </div>

                  {/* Wealth Level */}
                  <div>
                    <label htmlFor="contact-tier" className="block text-[9px] tracking-[0.25em] font-sans font-semibold text-cream/50 uppercase mb-2">
                      Advisory Request Level
                    </label>
                    <select
                      id="contact-tier"
                      value={tier}
                      onChange={(e) => setTier(e.target.value)}
                      className="w-full px-4 py-3 border border-outline/35 bg-ink text-cream text-xs font-sans tracking-widest focus:outline-none focus:border-gold rounded-none cursor-pointer"
                    >
                      <option value="collector">Private Home / Flat Hunter</option>
                      <option value="sovereign">Commercial Developer & Warehouse Placements</option>
                      <option value="legacy">Institutional Real Estate Investment Portfolios</option>
                    </select>
                  </div>
 
                  {/* Message field */}
                  <div>
                    <label htmlFor="contact-msg" className="block text-[9px] tracking-[0.25em] font-sans font-semibold text-cream/50 uppercase mb-2">
                      Inquiry Details
                    </label>
                    <textarea
                      id="contact-msg"
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify your budget, location preferences, or land size requirements across Hyderabad..."
                      className="w-full px-4 py-3 border border-outline/35 bg-ink text-cream text-xs font-sans tracking-widest placeholder:text-cream/20 focus:outline-none focus:border-gold rounded-none resize-none"
                    />
                  </div>
                </div>
 
                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-gold hover:bg-gold/95 text-ink font-sans font-bold text-[10px] tracking-[0.25em] uppercase py-4 transition-all duration-300 active:scale-95 flex items-center justify-center gap-2"
                  >
                    {isSending ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-ink" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Transmitting Coordinates...</span>
                      </>
                    ) : (
                      <>
                        <span>Transmit Secure Parameters</span>
                        <span className="text-[12px]">♦</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
 
          {/* RIGHT COLUMN: Global Private Desks */}
          <div
            className="bg-surface border border-outline/25 p-8 md:p-10 flex flex-col justify-between min-h-[580px] text-left"
          >
            {/* Header Content */}
            <div className="mb-4">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-6 h-[1px] bg-gold"></span>
                <span className="text-[9px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
                  Global Coordinates
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl text-cream font-serif mb-2">
                PRIVATE ESTABLISHMENTS
              </h2>
              <p className="text-[10px] tracking-[0.25em] text-cream/40 font-sans uppercase">
                Physical ledger review locations by invitation only.
              </p>
            </div>
 
            {/* Address points list */}
            <div className="flex-grow space-y-8 py-4">
              <div>
                <span className="text-[9px] tracking-[0.25em] text-gold font-sans font-bold uppercase block mb-2">
                  // HEAD OFFICE LOCATION
                </span>
                <p className="text-xs text-cream font-serif leading-relaxed mb-1">
                  Block-A 1, Prajapati House, 57/A/308,<br />
                  Kondapur, Sri Ram Nagar, Gachibowli,<br />
                  Hyderabad, Telangana – 500084
                </p>
                <p className="text-[9px] font-sans tracking-[0.2em] text-cream/50 uppercase">
                  Sri Ram Nagar Circle // Desk: +91 40 4880 2233
                </p>
              </div>

              <div className="w-full h-[1px] bg-outline/20"></div>

              <div>
                <span className="text-[9px] tracking-[0.25em] text-gold font-sans font-bold uppercase block mb-2">
                  // ADVISORY DESK HOURS
                </span>
                <p className="text-xs text-cream font-serif leading-relaxed mb-1">
                  Opens 8:00 AM Daily
                </p>
                <p className="text-[9px] font-sans tracking-[0.2em] text-cream/50 uppercase">
                  Available for Site Placements & Property Viewings
                </p>
              </div>

              <div className="w-full h-[1px] bg-outline/20"></div>

              <div>
                <span className="text-[9px] tracking-[0.25em] text-gold font-sans font-bold uppercase block mb-2">
                  // KEY BROKER CONTACT
                </span>
                <p className="text-xs text-cream font-serif leading-relaxed mb-1">
                  Prashant, Managing Steward
                </p>
                <p className="text-[9px] font-sans tracking-[0.2em] text-cream/50 uppercase">
                  Direct Line // prashant@govindaproperties.com
                </p>
              </div>
            </div>
 
            {/* Footer row directions indicator */}
            <div className="pt-6 border-t border-outline/20 flex items-center justify-between text-[9px] font-sans tracking-[0.25em] text-gold uppercase">
              <span className="text-cream/45">Verified Agency Directory</span>
              <span className="flex items-center gap-1.5 font-bold">
                HYDERABAD REGISTRY ♦ ACTIVE
              </span>
            </div>
          </div>
 
        </div>
      </div>
    </section>
  );
}
