import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import BookingCalendar from "@/components/BookingCalendar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Premium responsive header */}
      <Header />

      {/* Main landing container */}
      <main className="flex-1 pt-16">
        <Hero />
        <Services />
        <Team />
        <Testimonials />
        <BookingCalendar />
        <Contact />
      </main>

      {/* Premium footer */}
      <Footer />
    </div>
  );
}
