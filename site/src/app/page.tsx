import { About } from "@/components/About";
import { Audience } from "@/components/Audience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Nav } from "@/components/Nav";
import { WhatWeDo } from "@/components/WhatWeDo";

export default function Home() {
  return (
    <div className="relative flex min-h-full flex-col">
      <Nav />
      <main className="atmosphere relative flex-1">
        <Hero />
        <WhatWeDo />
        <HowItWorks />
        <Audience />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
