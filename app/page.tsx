import { Hero } from "@/components/sections/Hero";
import { SignatureOfferings } from "@/components/sections/SignatureOfferings";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Approach } from "@/components/sections/Approach";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { ArticlesPreview } from "@/components/sections/ArticlesPreview";
import { LocationContact } from "@/components/sections/LocationContact";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import Script from "next/script";

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": "G&G Hukuk Bürosu",
    "image": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop",
    "@id": "",
    "url": "https://gghukuk.placeholder",
    "telephone": "+905324578158",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Soğanlık Yeni, Baltacı Mehmet Paşa Sk. No:4 Ac Moment A blok Kat:13 D:145",
      "addressLocality": "Kartal",
      "addressRegion": "İstanbul",
      "postalCode": "34862",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.8943,
      "longitude": 29.1869
    },
    "priceRange": "$$" 
  };

  return (
    <>
      <Script
        id="schema-local-business"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Hero />
      <SignatureOfferings />
      <HowWeWork />
      <Approach />
      <About />
      <Testimonials />
      <ArticlesPreview />
      <LocationContact />
      <FAQ />
      <FinalCTA />
    </>
  );
}
