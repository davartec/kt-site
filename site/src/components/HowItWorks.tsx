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
      className="grid items-center gap-y-12 pt-[clamp(3rem,6vw,5rem)] pb-[clamp(4rem,9vw,8rem)] lg:grid-cols-2 lg:items-stretch lg:pb-0"
    >
      <div className="flex flex-col justify-center pr-6 pl-[max(1.5rem,calc((100vw-1160px)/2))] lg:h-full lg:pr-16 lg:pb-[calc(clamp(3rem,6vw,5rem)+4rem)] lg:pt-[clamp(2rem,4vw,3.5rem)]">
        <ol className="flex flex-col justify-between gap-y-4 lg:flex-1 lg:gap-y-0">
          {STEPS.map((step, index) => (
            <li key={step.n}>
              <Reveal
                delay={index * 0.12}
                className="flex items-start gap-7 py-5 sm:gap-10 lg:py-8"
              >
                <span className="display w-[1.5em] flex-none text-[clamp(3.25rem,5.6vw,5rem)] leading-[0.85] text-accent">
                  {step.n}
                </span>
                <div className="flex flex-col gap-2.5 pt-1">
                  <h3 className="display text-[clamp(1.75rem,2.2vw,2.25rem)] leading-[1.12]">
                    {step.title}
                  </h3>
                  <p className="max-w-[28ch] text-[1.125rem] leading-[1.55] text-ink-3">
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
      <div className="relative mx-4 flex min-w-0 flex-col gap-8 rounded-[2rem] bg-grafite px-6 py-10 lg:mx-0 lg:h-auto lg:min-h-[calc(max(100svh,42rem)-9.5rem)] lg:gap-10 lg:self-stretch lg:rounded-none lg:rounded-tl-[3rem] lg:py-14 lg:pr-[max(1.5rem,calc((100vw-1160px)/2))] lg:pl-16">
        <span
          aria-hidden
          className="absolute bottom-0 left-0 z-10 hidden size-12 translate-y-full bg-[radial-gradient(circle_at_100%_100%,transparent_3rem,var(--grafite)_calc(3rem+0.5px))] lg:block"
        />
        <Reveal className="@container w-full">
          <p className="display whitespace-nowrap text-[clamp(1.25rem,9cqi,3rem)] leading-none text-papel">
            É fácil, rápido e seguro
          </p>
        </Reveal>
        <Reveal delay={0.2} className="flex min-w-0 flex-1">
          <LiveCalls />
        </Reveal>
      </div>
    </section>
  );
}
