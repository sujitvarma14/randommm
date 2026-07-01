import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import PrivateAccess from "@/components/PrivateAccess";
import Amenities from "@/components/Amenities";
import Materiality from "@/components/Materiality";
import Craft from "@/components/Craft";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import BookingCalendar from "@/components/BookingCalendar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0e0b08] selection:bg-gold selection:text-ink">
      {/* Premium luxury responsive header */}
      <Header />

      {/* Main landing container */}
      <main className="flex-1">
        {/* Parallax cloud landing */}
        <Hero />
        
        {/* The Architectural Anthology (villa, tower, estate showcase) */}
        <Projects />

        {/* Private Access Spotlight reveal cursor section */}
        <PrivateAccess />

        {/* Signature Amenities cards (curtain scroll reveals) */}
        <Amenities />

        {/* Material wipe swatches section */}
        <Materiality />

        {/* Asymmetrical materials & editorial masonry grid */}
        <Craft />

        {/* Client Services accordion columns */}
        <Services />

        {/* Trusted stewards and advisors */}
        <Team />

        {/* Client collector chronicles */}
        <Testimonials />

        {/* Secure private viewings booking register */}
        <BookingCalendar />

        {/* Concierge pipeline & address telex lines */}
        <Contact />
      </main>

      {/* Premium editorial footer */}
      <Footer />
    </div>
  );
}
