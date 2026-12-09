import { About } from "./About";
import { FlowScene } from "./FlowScene";
import { Reveal } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

const ITEMS = [
  {
    title: "CaaS",
    body: "Simulação, proposta, assinatura, liberação, boletos e cobrança por Pix. O conector recebe no contrato que o integrador já usa e responde no mesmo formato.",
  },
  {
    title: "BaaS",
    body: "Chaves, transferência, QR Code, recebimento, devolução e os avisos que o sistema já espera. Separa o que passa direto e o que o destino ainda não cobre.",
  },
  {
    title: "KYs",
    body: "KYC e KYB: a conferência cadastral de pessoas e empresas antes de a operação seguir para o provedor.",
  },
];

/** Traço fino com ponta nos dois lados: a chamada vai e a resposta volta. */
function TwoWay({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-2 w-5 flex-none sm:w-10 ${className}`}
      preserveAspectRatio="none"
    >
      <path d="M1 4h38M4 1 1 4l3 3M36 1l3 3-3 3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Faixa escura logo abaixo do hero; fica dentro do mesmo palco escuro. */
export function WhatWeDoIntro() {
  return (
    <section
      id="sobre"
      className="relative bg-grafite pt-[clamp(6rem,11vw,10rem)] pb-[clamp(2rem,4vw,3.5rem)] text-papel md:bg-transparent"
    >
      <div className="shell flex flex-col items-center gap-5 text-center">
        <Reveal>
          <p className="font-mono text-[1.0625rem] font-medium tracking-[0.1em] text-papel uppercase sm:text-[1.1875rem]">
            Sobre a KT
          </p>
        </Reveal>
        <SplitTitle className="h2" text="Software que preserva o contrato." />
        <Reveal delay={0.15}>
          <p className="max-w-[600px] text-lg leading-[1.6] text-on-dark-soft">
            A KT é uma empresa de tecnologia. O produto é software: conectores
            que preservam o contrato de API e operam a tradução para o provedor.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="max-w-[460px] text-[0.97rem] leading-[1.65] text-pedra">
            A KT não é uma instituição de pagamento. O crédito e o Pix acontecem
            no provedor de destino.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function WhatWeDo() {
  return (
    <section className="flex flex-col">
      {/* O fluxo continua no escuro; o claro volta em "Como funciona". */}
      <div className="flex flex-col bg-grafite pt-[clamp(1rem,3vw,3rem)] pb-[clamp(4rem,8vw,7rem)] text-papel">
        {/* Grade 1fr/auto/1fr: o selo do meio fica exatamente sobre o "kt.". */}
        <Reveal className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 pb-2 font-mono text-[9.5px] tracking-[0.1em] whitespace-nowrap uppercase sm:gap-4 sm:text-[11px] sm:tracking-[0.16em]">
          <span className="flex items-center justify-end gap-2 sm:gap-4">
            <span className="rounded-full border px-3 py-1.5 sm:px-5 sm:py-2 border-papel/20 text-on-dark-soft">Seu sistema</span>
            <TwoWay className="text-papel/45" />
          </span>
          <span className="rounded-full border px-3 py-1.5 sm:px-5 sm:py-2 border-papel/70 text-papel">Conector KT</span>
          <span className="flex items-center gap-2 sm:gap-4">
            <TwoWay className="text-accent/80" />
            <span className="rounded-full border px-3 py-1.5 sm:px-5 sm:py-2 border-accent/40 text-accent">
              Provedor financeiro
            </span>
          </span>
        </Reveal>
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
        <About />
      </div>
    </section>
  );
}

/** CaaS, BaaS e KYs: o que a KT cobre, em linhas sobre o escuro. */
export function Products() {
  return (
    <div>
      {ITEMS.map((item, index) => (
        <Reveal
          key={item.title}
          delay={index * 0.12}
          className={`hover-row border-papel/15 ${index ? "border-t" : ""}`}
        >
          <article className="grid gap-x-10 gap-y-2.5 py-8 sm:grid-cols-[9.5rem_1fr]">
            <h3 className="display text-[1.625rem] leading-[1.1]">{item.title}</h3>
            <p className="max-w-[40ch] text-[0.97rem] leading-[1.65] text-on-dark-soft">{item.body}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
