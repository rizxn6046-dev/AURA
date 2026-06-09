import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import Hero from "@/components/sections/hero";
import TrustBar from "@/components/sections/trust-bar";
import Destinations from "@/components/sections/destinations";
import Timeline from "@/components/sections/timeline";
import Stats from "@/components/sections/stats";
import Testimonials from "@/components/sections/testimonials";
import BookingSection from "@/components/sections/booking-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Destinations />
        <Timeline />
        <Stats />
        <Testimonials />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}
