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
  const [service, setService] = useState<string>("general");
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
    { time: "10:30 AM", label: "Morning — 10:30 AM", period: "Morning", available: true },
    { time: "11:30 AM", label: "Morning — 11:30 AM", period: "Morning", available: false },
    { time: "02:30 PM", label: "Afternoon — 02:30 PM", period: "Afternoon", available: true },
    { time: "03:30 PM", label: "Afternoon — 03:30 PM", period: "Afternoon", available: true },
    { time: "04:30 PM", label: "Evening — 04:30 PM", period: "Evening", available: true },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !selectedSlot) {
      alert("Please fill in all details and select a time slot.");
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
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

  // Helper to render session specific SVG icons
  const renderSessionIcon = (period: "Morning" | "Afternoon" | "Evening") => {
    switch (period) {
      case "Morning":
        return (
          <svg className="w-4 h-4 mr-2 text-current flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 6.364A5 5 0 118 12a5 5 0 018.485-3.536z" />
          </svg>
        );
      case "Afternoon":
        return (
          <svg className="w-4 h-4 mr-2 text-current flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 6.364A5 5 0 118 12a5 5 0 018.485-3.536z" />
          </svg>
        );
      case "Evening":
        return (
          <svg className="w-4 h-4 mr-2 text-current flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        );
    }
  };

  return (
    <section id="booking" className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface transition-colors duration-300">
      <div className="max-w-4xl mx-auto bg-white dark:bg-surface-container-lowest rounded-3xl p-6 md:p-12 shadow-xl border border-secondary/5 relative overflow-hidden">
        {/* Success Booking Overlay */}
        {isConfirmed && (
          <div className="absolute inset-0 bg-primary z-20 flex flex-col items-center justify-center text-center p-8 animate-fade-in text-white">
            <div className="w-20 h-20 bg-secondary-container text-secondary rounded-full flex items-center justify-center mb-6 shadow-md animate-scale-up">
              <svg className="w-10 h-10 text-current" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-extrabold text-2xl mb-2 text-white">Booking Confirmed!</h3>
            <p className="font-medium text-sm text-slate-300 max-w-sm mb-6">
              Thank you, <span className="text-white font-bold">{name}</span>. Your appointment is scheduled for{" "}
              <span className="text-white font-bold">{datesList[selectedDateIdx].fullDateString}</span> at{" "}
              <span className="text-white font-bold">{selectedSlot}</span> for{" "}
              <span className="text-white font-bold capitalize">{service} dentistry</span>.
            </p>
            <button
              onClick={resetForm}
              className="bg-secondary hover:bg-secondary/90 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
            >
              Book Another Appointment
            </button>
          </div>
        )}

        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="font-extrabold text-3xl text-primary mb-3 tracking-tight">
            Schedule an Appointment
          </h2>
          <p className="font-medium text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
            Select your preferred date, time slot, and fill out your details. Our reception team will reach out to confirm.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Date Selector Slider */}
          <div>
            <label className="block text-sm font-bold text-primary mb-3">
              1. Select Date
            </label>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {datesList.map((date, idx) => {
                const isSelected = selectedDateIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedDateIdx(idx);
                      setSelectedSlot(null); // Reset slot selection when date changes
                    }}
                    className={`flex-1 min-w-[75px] aspect-square rounded-2xl flex flex-col items-center justify-center p-2.5 transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-secondary border-secondary text-white shadow-md"
                        : date.isToday
                        ? "bg-primary border-primary text-white"
                        : "bg-surface-container-low border-outline-variant/30 text-on-surface-variant hover:bg-surface-container"
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider mb-1">
                      {date.dayName}
                    </span>
                    <span className="text-lg font-extrabold leading-none mb-0.5">
                      {date.dayNum}
                    </span>
                    <span className="text-[9px] font-semibold">
                      {date.month}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Slot Grid */}
          <div>
            <label className="block text-sm font-bold text-primary mb-3">
              2. Select Available Slot
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {slots.map((slot, idx) => {
                const isSelected = selectedSlot === slot.time;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setSelectedSlot(slot.time)}
                    className={`p-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-center cursor-pointer min-h-[50px] shadow-sm select-none ${
                      !slot.available
                        ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-50"
                        : isSelected
                        ? "bg-secondary border-secondary text-white shadow-md ring-2 ring-secondary/20"
                        : "bg-white dark:bg-surface-container-low border-outline-variant hover:bg-surface-container text-on-surface hover:shadow"
                    }`}
                  >
                    {renderSessionIcon(slot.period)}
                    <span>{slot.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Patient Details Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div>
              <label htmlFor="patient-name" className="block text-xs font-bold text-primary mb-2">
                Patient Name
              </label>
              <input
                id="patient-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                className="w-full px-4 py-3 rounded-xl border border-outline-variant focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 transition-all text-sm font-medium bg-white dark:bg-surface-container-low"
              />
            </div>

            <div>
              <label htmlFor="patient-phone" className="block text-xs font-bold text-primary mb-2">
                Contact Number
              </label>
              <input
                id="patient-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter 10-digit number"
                className="w-full px-4 py-3 rounded-xl border border-outline-variant focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 transition-all text-sm font-medium bg-white dark:bg-surface-container-low"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="service-type" className="block text-xs font-bold text-primary mb-2">
                Treatment Concern
              </label>
              <select
                id="service-type"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-outline-variant focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/15 transition-all text-sm font-semibold bg-white dark:bg-surface-container-low text-on-surface"
              >
                <option value="general">General Dentistry & Cleaning</option>
                <option value="cosmetic">Cosmetic Veneers & Whitening</option>
                <option value="orthodontics">Clear Aligners & Braces</option>
                <option value="implants">Dental Implants & Restorative</option>
              </select>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-secondary hover:bg-secondary/90 text-white py-4 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Processing Appointment...</span>
                </>
              ) : (
                <>
                  {/* Real responsive padlock inline SVG */}
                  <svg className="w-4 h-4 text-white align-middle" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  <span className="ml-2">Confirm Secure Booking</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
