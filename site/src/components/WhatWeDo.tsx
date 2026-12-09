import { FlowScene } from "./FlowScene";
import { Reveal } from "./Reveal";

const ITEMS = [
  {
    title: "CaaS",
    body: "Simulação, proposta, assinatura, liberação e muito mais. O conector recebe no contrato que o integrador já usa e responde no mesmo formato.",
  },
  {
    title: "BaaS",
    body: "Chaves, transferência, QR Code, recebimento, devolução, boletos, cobrança por Pix e muito mais. O conector recebe no contrato que o integrador já usa e responde no mesmo formato.",
  },
  {
    title: "KYs",
    body: "Serviços de KYC, KYB, KYE, KYS e KYP. A conferência cadastral de pessoas e empresas para a sua operação seguir com segurança e compliance, de acordo com sua necessidade e o modelo do provedor.",
  },
];

const MARK =
  "min-w-0 font-medium leading-tight tracking-[0.06em] text-accent uppercase text-[clamp(0.72rem,2.5vw,0.95rem)] min-[1100px]:pointer-events-none min-[1100px]:absolute min-[1100px]:bottom-0 min-[1100px]:whitespace-nowrap min-[1100px]:text-[1.0625rem] min-[1100px]:tracking-[0.08em]";

export function WhatWeDo() {
  return (
    <section id="sobre" className="flex scroll-mt-24 flex-col">
      {/* O fluxo continua no escuro; o claro volta em "Como funciona". */}
      <div className="flex flex-col bg-grafite pt-8 pb-[clamp(4rem,8vw,7rem)] text-papel">
        {/* Abaixo de 1100px o texto centrado em 11% e 89% sai da tela e
            se sobrepõe. Três colunas mantêm os rótulos inteiros. */}
        <div className="mb-3 grid grid-cols-3 items-end gap-x-2 px-3 min-[1100px]:relative min-[1100px]:block min-[1100px]:h-8 min-[1100px]:px-0">
          <span className={`${MARK} text-left min-[1100px]:left-[11%] min-[1100px]:-translate-x-1/2`}>
            Seu sistema
          </span>
          <span className={`${MARK} text-center min-[1100px]:left-1/2 min-[1100px]:-translate-x-1/2`}>
            Conector KT
          </span>
          <span className={`${MARK} text-right min-[1100px]:right-[11%] min-[1100px]:translate-x-1/2`}>
            Provedor financeiro
          </span>
        </div>
        <div className="relative h-[clamp(280px,34vw,460px)]">
          <FlowScene />
          <Reveal className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <p
              role="img"
              aria-label="kt."
              className="kt-pulse display flex size-[136px] items-center justify-center rounded-full bg-papel pb-1 text-grafite text-[51px] transition-transform duration-500 ease-out hover:scale-110"
            >
              kt<span className="text-accent">.</span>
            </p>
          </Reveal>
        </div>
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
