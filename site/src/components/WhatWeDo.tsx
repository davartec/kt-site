import { FlowScene } from "./FlowScene";
import { Reveal, Rule } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

const ITEMS = [
  {
    title: "Crédito",
    body: "Simulação, proposta, assinatura, liberação, boletos e cobrança por Pix. O conector recebe no contrato que o integrador já usa e responde no mesmo formato.",
  },
  {
    title: "Pix",
    body: "Chaves, transferência, QR Code, recebimento, devolução e os avisos que o sistema já espera. Separa o que passa direto e o que o destino ainda não cobre.",
  },
  {
    title: "Fluxo",
    body: "Contrato in, tradução KT, provedor out. Crédito e Pix no destino, com a mesma superfície de API na entrada.",
  },
];

/** Faixa escura logo abaixo do hero; fica dentro do mesmo palco escuro. */
export function WhatWeDoIntro() {
  return (
    <section
      id="o-que-fazemos"
      className="relative bg-grafite pt-[clamp(5rem,10vw,9rem)] pb-[clamp(2rem,4vw,3.5rem)] text-papel md:bg-transparent"
    >
      <div className="shell flex flex-wrap gap-x-16 gap-y-6">
        <Reveal className="flex-[1_1_220px] pt-4">
          <p className="eyebrow !text-papel">O que fazemos</p>
        </Reveal>
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-5">
          <SplitTitle className="h2" text="O contrato permanece. Muda o endereço." />
          <Reveal delay={0.15}>
            <p className="max-w-[600px] text-lg leading-[1.6] text-on-dark-soft">
              O software da KT fica entre o sistema de quem integra e o provedor
              financeiro. Traduz a chamada, devolve no formato que o sistema já
              espera.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function WhatWeDo() {
  return (
    <section className="flex flex-col">
      {/* Fluxo e cartões continuam no escuro; o claro volta em "Como funciona". */}
      <div className="flex flex-col bg-grafite pt-[clamp(1rem,3vw,3rem)] text-papel">
        <div className="relative h-[clamp(240px,30vw,420px)]">
          <FlowScene />
          <Reveal className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <p
              role="img"
              aria-label="kt."
              className="display flex size-[92px] items-center justify-center rounded-full bg-papel pb-1 text-grafite text-[34px] transition-transform duration-500 ease-out hover:scale-110"
            >
              kt<span className="text-accent">.</span>
            </p>
          </Reveal>
        </div>
        <div className="shell">
          <Rule className="bg-papel/20" />
          <Reveal className="grid grid-cols-3 gap-4 py-4 font-mono text-[13px] font-medium tracking-[0.06em] text-papel uppercase">
            <span>Contrato in</span>
            <span className="text-center">Tradução KT</span>
            <span className="text-right text-accent">Provedor out</span>
          </Reveal>
        </div>
      </div>

      <div className="bg-grafite pt-12 pb-[clamp(2.5rem,5vw,4.5rem)] text-papel">
      <div className="shell">
        <Rule className="bg-papel/50" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-8">
          {ITEMS.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.12} className="hover-row border-b border-papel/15">
              <article className="flex flex-col gap-3.5 pt-8 pb-10">
                <h3 className="display text-[1.75rem]">{item.title}</h3>
                <p className="text-[0.97rem] leading-[1.65] text-on-dark-soft">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
