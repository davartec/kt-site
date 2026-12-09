import { Audience } from "@/components/Audience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Nav } from "@/components/Nav";
import { Origem } from "@/components/Origem";
import { HeroRings } from "@/components/HeroRings";
import { WhatWeDo, WhatWeDoIntro } from "@/components/WhatWeDo";

export default function Home() {
  return (
    <div id="topo" className="relative flex min-h-full flex-col overflow-x-clip">
      <main className="flex-1">
        {/* Palco escuro: metade direita do hero + faixa "O que fazemos",
            com um único fundo e as mesmas ondas por baixo dos dois. */}
        <div className="dark-stage">
          <HeroRings />
          <div aria-hidden className="stage-card" />
          <Hero />
          <WhatWeDoIntro />
        </div>
        <WhatWeDo />
        <HowItWorks />
        <Audience />
        <Origem />
      </main>
      <Nav />
      <div className="bg-grafite text-papel">
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
