import { LiveCalls } from "./LiveCalls";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "O contrato permanece",
    body: "Troque a URL base e o token. O resto continua igual.",
  },
  {
    n: "02",
    title: "Cada rota é testada antes",
    body: "Um provedor simulado deixa percorrer o fluxo antes de ligar o tráfego.",
  },
  {
    n: "03",
    title: "A mesma chamada, a mesma resposta",
    body: "Se a operação chega de novo, nada é criado em dobro.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="grid items-center gap-y-12 pt-[clamp(3rem,6vw,5rem)] pb-[clamp(4rem,9vw,8rem)] lg:grid-cols-2 lg:pb-0"
    >
      <div className="pr-6 pl-[max(1.5rem,calc((100vw-1160px)/2))] lg:pr-16 lg:pb-[calc(clamp(3rem,6vw,5rem)+4rem)]">
        <Reveal>
          <p className="font-mono text-[1.0625rem] font-medium tracking-[0.1em] text-ink uppercase sm:text-[1.1875rem]">
            Como funciona
          </p>
        </Reveal>

        <ol className="mt-[clamp(1.5rem,3vw,2.5rem)]">
          {STEPS.map((step, index) => (
            <li key={step.n}>
              <Reveal
                delay={index * 0.12}
                className="flex items-start gap-6 py-6 sm:gap-8"
              >
                <span className="display w-[1.6em] flex-none text-[clamp(2.75rem,5vw,4rem)] leading-[0.9] text-accent">
                  {step.n}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="display text-[1.5rem] leading-[1.15]">
                    {step.title}
                  </h3>
                  <p className="max-w-[34ch] text-[0.97rem] leading-[1.6] text-ink-3">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {/* Cartão escuro na borda direita, do tamanho do cartão claro do hero.
          Embaixo ele emenda no bloco escuro de Crédito, Pix e Fluxo. */}
      <div className="mx-4 flex min-w-0 flex-col gap-8 rounded-[2rem] bg-grafite px-6 py-10 lg:mx-0 lg:gap-10 lg:h-[calc(max(100svh,42rem)-9.5rem)] lg:rounded-none lg:rounded-tl-[3rem] lg:py-14 lg:pr-[max(1.5rem,calc((100vw-1160px)/2))] lg:pl-16">
        <Reveal>
          <p className="display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.1] text-papel">
            <span className="mb-2 block text-[0.6em] font-normal text-on-dark-soft">É…</span>
            Fácil, Rápido e Seguro<span className="text-accent">.</span>
          </p>
        </Reveal>
        <Reveal delay={0.2} className="flex min-w-0 flex-1">
          <LiveCalls />
        </Reveal>
      </div>
    </section>
  );
}
