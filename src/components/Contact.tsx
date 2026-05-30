"use client";
 
import React, { useState } from "react";
 
export default function Contact() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isSent, setIsSent] = useState<boolean>(false);
 
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !message) {
      alert("Please fill in all details before submitting.");
      return;
    }
 
    setIsSending(true);
    // Simulate secure API submit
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
      id="contact"
      className="py-20 px-4 md:px-16 bg-[#EEF0F8] transition-colors duration-300"
      style={{ fontFamily: '"DM Sans", sans-serif' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          
          {/* LEFT COLUMN: Mail Us Form Card */}
          <div
            id="mail-us-card"
            className="bg-white rounded-2xl border border-[#0F1A3C]/10 p-8 md:p-10 shadow-[0_10px_30px_rgba(15,26,60,0.04)] flex flex-col justify-between min-h-[550px]"
          >
            {/* Header Content */}
            <div className="mb-6">
              <h2 className="font-extrabold text-2xl md:text-3xl text-[#0F1A3C] mb-2 flex items-center gap-3">
                <i className="fa-regular fa-envelope text-[#0D7A6A] text-2xl md:text-3xl"></i>
                Mail Us
              </h2>
              <p className="text-sm font-semibold text-[#0F1A3C]/60 leading-relaxed italic">
                Fill in your details and we will get back to you promptly.
              </p>
            </div>
 
            {/* Conditional Rendering: Success Confirmation OR Form Content */}
            {isSent ? (
              <div id="contact-success-container" className="flex-grow flex flex-col items-center justify-center text-center p-6 animate-fade-in">
                <div className="w-16 h-16 bg-[#EEF8F6] text-[#0D7A6A] rounded-full flex items-center justify-center mb-6 border border-[#0D7A6A]/10 shadow-sm">
                  <i className="fa-solid fa-circle-check text-3xl"></i>
                </div>
                <h3 className="font-bold text-2xl text-[#0F1A3C] mb-3">Message Submitted!</h3>
                <p className="text-sm text-[#0F1A3C]/75 max-w-sm mb-8 leading-relaxed font-semibold">
                  Thank you, <span className="text-[#0D7A6A] font-extrabold">{name}</span>. Your inquiry has been securely received by Trident Advanced Dental Care. We will be in touch shortly.
                </p>
                <button
                  id="contact-reset-btn"
                  onClick={handleReset}
                  className="bg-[#0F1A3C] hover:bg-[#0F1A3C]/90 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer flex items-center gap-2"
                >
                  <i className="fa-solid fa-arrow-rotate-left"></i>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Name field - Full Width */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-[#0F1A3C] mb-2">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full px-4 py-3 rounded-xl border border-[#0F1A3C]/15 focus:outline-none focus:border-[#0D7A6A] focus:ring-2 focus:ring-[#0D7A6A]/15 transition-all text-sm font-semibold text-[#0F1A3C] bg-white"
                    />
                  </div>
 
                  {/* Email & Phone side-by-side (50/50) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#0F1A3C] mb-2">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#0F1A3C]/15 focus:outline-none focus:border-[#0D7A6A] focus:ring-2 focus:ring-[#0D7A6A]/15 transition-all text-sm font-semibold text-[#0F1A3C] bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-[#0F1A3C] mb-2">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter 10-digit number"
                        className="w-full px-4 py-3 rounded-xl border border-[#0F1A3C]/15 focus:outline-none focus:border-[#0D7A6A] focus:ring-2 focus:ring-[#0D7A6A]/15 transition-all text-sm font-semibold text-[#0F1A3C] bg-white"
                      />
                    </div>
                  </div>
 
                  {/* Message field - Full Width */}
                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-bold text-[#0F1A3C] mb-2">
                      Message / Inquiry
                    </label>
                    <textarea
                      id="contact-msg"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you today?"
                      className="w-full px-4 py-3 rounded-xl border border-[#0F1A3C]/15 focus:outline-none focus:border-[#0D7A6A] focus:ring-2 focus:ring-[#0D7A6A]/15 transition-all text-sm font-semibold text-[#0F1A3C] bg-white resize-none"
                    />
                  </div>
                </div>
 
                {/* Submit button with Send Arrow Icon */}
                <div className="pt-2">
                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-[#0F1A3C] hover:bg-[#0F1A3C]/90 text-white py-4 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    {isSending ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Message</span>
                        <i className="fa-solid fa-paper-plane text-xs align-middle"></i>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
 
          {/* RIGHT COLUMN: Clickable Google Maps Card */}
          <a
            id="google-maps-card"
            href="https://maps.app.goo.gl/D1gAmjUPd4xGMQLAA"
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-white rounded-2xl border border-[#0F1A3C]/10 p-8 md:p-10 shadow-[0_10px_30px_rgba(15,26,60,0.04)] relative overflow-hidden flex flex-col justify-between min-h-[550px] transition-all hover:shadow-[0_15px_40px_rgba(15,26,60,0.08)] cursor-pointer"
          >
            {/* Header Content */}
            <div className="mb-4">
              <h2 className="font-extrabold text-2xl md:text-3xl text-[#0F1A3C] mb-2 flex items-center gap-3">
                <i className="fa-solid fa-map-pin text-[#0D7A6A] text-2xl md:text-3xl"></i>
                Find Us on the Map
              </h2>
              <p className="text-sm font-semibold text-[#0F1A3C]/60 leading-relaxed italic">
                Trident Advanced Dental Care, KPHB 9th Phase, Kukatpally.
              </p>
            </div>
 
            {/* Maps Iframe Container */}
            <div className="flex-1 w-full rounded-xl overflow-hidden relative border border-[#0F1A3C]/10 bg-slate-100 min-h-[280px]">
              {/* Iframe set to pointer-events-none so clicking bubbles up to the parent card anchor <a> */}
              <iframe
                src="https://maps.google.com/maps?q=Trident%20Advanced%20Dental%20Care,%20KPHB%209th%20Phase,%20Kukatpally&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                className="w-full h-full border-0 pointer-events-none absolute inset-0"
                loading="lazy"
                title="Trident Dental Office Map Location"
              ></iframe>
 
              {/* Hover Teal Overlay with External Link Icon */}
              <div className="absolute inset-0 bg-[#0F1A3C]/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                <span className="bg-[#0D7A6A] hover:bg-[#0D7A6A]/95 text-white font-extrabold text-xs px-5 py-3.5 rounded-xl shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2">
                  <span>Open in Google Maps</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </span>
              </div>
            </div>
 
            {/* Footer row directions indicator */}
            <div className="mt-6 pt-4 border-t border-[#0F1A3C]/10 flex items-center justify-between text-sm font-bold text-[#0D7A6A]">
              <span className="text-[#0F1A3C]/75">Tap to get directions</span>
              <span className="flex items-center gap-1.5 transition-transform duration-300 group-hover:translate-x-1">
                Google Maps
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </span>
            </div>
          </a>
 
        </div>
      </div>
    </section>
  );
}
