import { MessageCircle } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import Hero from "@/components/site/Hero";
import BookingPanel from "@/components/site/BookingPanel";
import Promise from "@/components/site/Promise";
import Fleet from "@/components/site/Fleet";
import Routes from "@/components/site/Routes";
import Experience from "@/components/site/Experience";
import DispatchBand from "@/components/site/DispatchBand";
import Reviews from "@/components/site/Reviews";
import Faq from "@/components/site/Faq";
import SiteFooter from "@/components/site/SiteFooter";
import { LanguageProvider } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";

function HomeContent() {
  return (
    <div className="min-h-screen bg-bone">
      <SiteHeader />
      <main>
        <Hero />
        <BookingPanel />
        <Promise />
        <Fleet />
        <Routes />
        <Experience />
        <DispatchBand />
        <Reviews />
        <Faq />
      </main>
      <SiteFooter />

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with KM Transfer Services on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-steel text-bone shadow-lg transition-transform hover:scale-105 sm:hidden"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomeContent />
    </LanguageProvider>
  );
}
