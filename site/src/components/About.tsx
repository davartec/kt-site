import { Reveal } from "./Reveal";
import { SobreArt } from "./SobreArt";
import { SplitTitle } from "./SplitTitle";

/** Sobre nós: logo depois do hero, no palco escuro, numa seção da altura de "Como funciona": título grande à esquerda, texto à direita. */
export function SobreNos() {
  return (
    <div
      id="sobre-nos"
      className="shell relative grid scroll-mt-24 items-center gap-x-20 gap-y-8 py-[clamp(4rem,8vw,7rem)] text-papel lg:min-h-[calc(max(100svh,42rem)-9.5rem)] lg:grid-cols-2"
    >
      {/* Esquerda: ilustração (só no desktop). Direita: o texto. */}
      <Reveal className="hidden items-center justify-center lg:flex">
        <SobreArt className="h-auto w-full max-w-[600px]" />
      </Reveal>
      <div className="flex flex-col gap-7 lg:col-start-2 lg:text-right">
        <Reveal>
          <h2 className="h2 text-[clamp(3rem,6.2vw,5.25rem)] leading-[1.05]">
            Sobre nós<span className="text-accent">.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="text-[clamp(1.375rem,1.95vw,1.75rem)] leading-[1.5] text-on-dark-soft">
            A KT Tecnologias conecta empresas e instituições ao sistema financeiro. Construímos e operamos a camada de integração entre o seu sistema e os provedores financeiros, com segurança, auditoria, resiliência e compliance, tudo no mesmo lugar, para que a sua operação continue rodando enquanto nós absorvemos o overhead técnico, arquitetura, infraestrutura e conectividade.
          </p>
        </Reveal>
      </div>
    </div>
  );
}

/** Frase entre o hero e o fluxo, no palco escuro; as ondas do hero morrem na metade dela. */
export function About() {
  return (
    <div
      id="o-que-fazemos"
      className="shell @container relative flex scroll-mt-24 flex-col items-center gap-5 pt-[clamp(3rem,6vw,5rem)] pb-[clamp(1.5rem,3vw,2.5rem)] text-center text-papel"
    >
      <SplitTitle
        className="h2 max-w-none whitespace-nowrap text-[clamp(0.7rem,3.85cqi,2.95rem)]"
        text="Seu sistema aponta para KT e a gente resolve"
      />
      <Reveal delay={0.12}>
        <p className="max-w-[600px] text-lg leading-[1.6] text-on-dark-soft">
          O software da KT fica entre o sistema de quem integra e o provedor
          financeiro. Traduz a chamada, devolve no formato que o sistema já
          espera.
        </p>
      </Reveal>
    </div>
  );
}
