"use client";

import React, { useState } from "react";

interface TimeSlot {
  time: string;
  label: string;
  period: "Morning" | "Afternoon" | "Evening";
  available: boolean;
}

export default function BookingCalendar() {
  const [selectedDateIdx, setSelectedDateIdx] = useState<number>(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [service, setService] = useState<string>("buy");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  // Generate next 7 days starting from current date
  const generateDates = () => {
    const dates = [];
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        dayName: dayNames[d.getDay()],
        dayNum: d.getDate(),
        month: monthNames[d.getMonth()],
        fullDateString: d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        isToday: i === 0,
      });
    }
    return dates;
  };

  const datesList = generateDates();

  const slots: TimeSlot[] = [
    { time: "09:30 AM", label: "Morning — 09:30 AM", period: "Morning", available: true },
    { time: "11:00 AM", label: "Morning — 11:00 AM", period: "Morning", available: true },
    { time: "01:30 PM", label: "Midday — 01:30 PM", period: "Afternoon", available: false },
    { time: "03:00 PM", label: "Afternoon — 03:00 PM", period: "Afternoon", available: true },
    { time: "04:30 PM", label: "Twilight — 04:30 PM", period: "Evening", available: true },
    { time: "06:00 PM", label: "Evening — 06:00 PM", period: "Evening", available: true },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !selectedSlot) {
      alert("Please enter credentials and select an available briefing slot.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsConfirmed(true);
    }, 1500);
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setSelectedSlot(null);
    setIsConfirmed(false);
  };

  return (
    <section id="concierge" className="py-24 bg-ink text-cream border-t border-outline/20">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-4xl mx-auto bg-surface border border-outline/25 p-6 md:p-12 relative overflow-hidden">
          
          {/* Confirmed view */}
          {isConfirmed && (
            <div className="absolute inset-0 bg-ink z-50 flex flex-col items-center justify-center text-center p-8 animate-fade-in text-cream">
              <div className="w-16 h-16 border border-gold text-gold rounded-none flex items-center justify-center mb-6 shadow-md">
                <span className="text-xl">♦</span>
              </div>
              <h3 className="font-serif text-2xl mb-4 text-cream">Briefing Registered</h3>
              <p className="font-sans font-light text-xs tracking-widest text-cream/70 max-w-md mb-8 leading-relaxed">
                Steward coordination successful. We have registered a slot for{" "}
                <span className="text-gold font-bold">{name}</span> on{" "}
                <span className="text-gold font-bold">{datesList[selectedDateIdx].fullDateString}</span> at{" "}
                <span className="text-gold font-bold">{selectedSlot}</span> regarding{" "}
                <span className="text-gold font-bold uppercase">{service} services</span>. 
                A private encrypted connection token will be transmitted to you shortly.
              </p>
              <button
                onClick={resetForm}
                className="border border-gold hover:bg-gold hover:text-ink text-gold font-sans font-bold text-[10px] tracking-[0.2em] px-8 py-4 transition-all uppercase"
              >
                Schedule Another Briefing
              </button>
            </div>
          )}

          {/* Section Title */}
          <div className="text-center mb-12 flex flex-col items-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-gold"></span>
              <span className="text-[10px] tracking-[0.4em] text-gold font-sans font-semibold uppercase">
                Concierge registry
              </span>
              <span className="w-6 h-[1px] bg-gold"></span>
            </div>
            
            <h2 className="text-3xl md:text-4xl text-cream font-serif mb-4">
              PRIVATE VIEWINGS & BRIEFINGS
            </h2>
            <p className="text-xs text-cream/60 font-sans font-light tracking-widest leading-relaxed max-w-md">
              Secure an encrypted appointment window with a dedicated steward for physical collection walkthroughs or portfolio briefings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Step 1: Calendar Dates Selector */}
            <div>
              <label className="block text-[10px] tracking-[0.25em] font-sans font-semibold text-gold uppercase mb-4">
                1. Select Briefing Date
              </label>
              <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin">
                {datesList.map((date, idx) => {
                  const isSelected = selectedDateIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedDateIdx(idx);
                        setSelectedSlot(null);
                      }}
                      className={`flex-1 min-w-[80px] aspect-square border transition-all duration-300 flex flex-col items-center justify-center p-2 rounded-none ${
                        isSelected
                          ? "bg-gold border-gold text-ink"
                          : date.isToday
                          ? "bg-transparent border-gold text-gold"
                          : "bg-surface border-outline/25 text-cream/60 hover:border-cream/30"
                      }`}
                    >
                      <span className="text-[8px] font-sans tracking-widest uppercase mb-1">
                        {date.dayName}
                      </span>
                      <span className="text-xl font-serif leading-none mb-1">
                        {date.dayNum}
                      </span>
                      <span className="text-[8px] font-sans tracking-widest uppercase font-semibold">
                        {date.month}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Time Slots */}
            <div>
              <label className="block text-[10px] tracking-[0.25em] font-sans font-semibold text-gold uppercase mb-4">
                2. Select Available Hour (UTC)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {slots.map((slot, idx) => {
                  const isSelected = selectedSlot === slot.time;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => setSelectedSlot(slot.time)}
                      className={`p-4 border text-[9px] tracking-[0.25em] font-sans uppercase font-bold transition-all flex items-center justify-center min-h-[50px] rounded-none ${
                        !slot.available
                          ? "bg-ink border-outline/10 text-cream/20 cursor-not-allowed opacity-30"
                          : isSelected
                          ? "bg-gold border-gold text-ink shadow-[0_0_15px_rgba(200,169,106,0.3)]"
                          : "bg-ink border-outline/25 text-cream hover:border-gold/50"
                      }`}
                    >
                      <span className="mr-2">♦</span>
                      <span>{slot.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Client Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="text-left">
                <label htmlFor="client-name" className="block text-[9px] tracking-[0.25em] font-sans font-semibold text-cream/50 uppercase mb-2">
                  Client Credentials Name
                </label>
                <input
                  id="client-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full legal name"
                  className="w-full px-5 py-4 border border-outline/35 bg-ink text-cream text-xs font-sans tracking-widest placeholder:text-cream/20 focus:outline-none focus:border-gold rounded-none"
                />
              </div>

              <div className="text-left">
                <label htmlFor="client-phone" className="block text-[9px] tracking-[0.25em] font-sans font-semibold text-cream/50 uppercase mb-2">
                  Secure Contact Token
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter contact number"
                  className="w-full px-5 py-4 border border-outline/35 bg-ink text-cream text-xs font-sans tracking-widest placeholder:text-cream/20 focus:outline-none focus:border-gold rounded-none"
                />
              </div>

              <div className="md:col-span-2 text-left">
                <label htmlFor="concierge-concern" className="block text-[9px] tracking-[0.25em] font-sans font-semibold text-cream/50 uppercase mb-2">
                  Primary Briefing Concern
                </label>
                <select
                  id="concierge-concern"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-5 py-4 border border-outline/35 bg-ink text-cream text-xs font-sans tracking-widest focus:outline-none focus:border-gold rounded-none appearance-none font-medium cursor-pointer"
                >
                  <option value="buy">Private Portfolio Acquisition Briefing</option>
                  <option value="sell">Landmark Asset Divestment Stewardship</option>
                  <option value="rent">Curated Seasonal Retreat Leasing</option>
                  <option value="consult">Architectural Monolith Commissioning</option>
                </select>
              </div>
            </div>

            {/* Step 4: Submission */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold hover:bg-gold/95 text-ink font-sans font-bold text-[10px] tracking-[0.25em] uppercase py-5 rounded-none transition-all duration-300 active:scale-95 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-ink" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Establishing Secure Encryption...</span>
                  </>
                ) : (
                  <>
                    <span className="text-[12px]">♦</span>
                    <span>Submit Secured Request</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
