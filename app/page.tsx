import SplashScreen from "@/components/SplashScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ManifestoSection from "@/components/ManifestoSection";
import QuemSomosSection from "@/components/QuemSomosSection";
import SpacesAccordion from "@/components/SpacesAccordion";
import VillaShowcase from "@/components/VillaShowcase";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import FinaleCTA from "@/components/FinaleCTA";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CookieConsent from "@/components/CookieConsent";

export default function Home() {
  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-[#F7F4EE] text-[#16231C]">
      <SplashScreen />
      <Navbar />
      <main id="conteudo-principal">
        <Hero />
        <ManifestoSection />
        <SpacesAccordion />
        <VillaShowcase />
        <QuemSomosSection />
        <TestimonialsSection />
        <FAQSection />
        <FinaleCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CookieConsent />
    </div>
  );
}
