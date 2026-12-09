import { Reveal } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

const MODEL = [
  {
    title: "Análise de risco",
    body: "Bureaus, score e motor de risco. Aprova, reprova ou encaminha para a mesa, com análise humana.",
  },
  {
    title: "Monitoramento de eventos",
    body: "Pix, cadastro e KYC num barramento comum. Cada evento fica gravado em histórico imutável.",
  },
  {
    title: "Autorização em tempo real",
    body: "Pix, TED e crédito autorizados ou negados com dados já calculados, e trilha de auditoria.",
  },
];

/** Origem: análise de risco, PLD, compliance e KYs, numa seção toda clara. */
export function Origem() {
  return (
    <section
      id="origem"
      className="shell scroll-mt-24 pt-[clamp(2rem,5vw,4rem)] pb-[clamp(4rem,9vw,8rem)]"
    >
      <div className="grid items-center gap-x-20 gap-y-10 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <Reveal>
            <p className="font-mono text-[1.0625rem] font-medium tracking-[0.1em] text-ink uppercase sm:text-[1.1875rem]">
              Origem
            </p>
          </Reveal>
          <SplitTitle className="h2 max-w-[13ch]" text="Todo relacionamento aprovado na" accent="entrada." />
          <Reveal delay={0.15}>
            <p className="max-w-[460px] text-lg leading-[1.6] text-ink-2">
              Análise de risco, PLD e compliance num só lugar. KYC, KYP e demais
              KYs, parametrizados pela política de cada instituição e conectados
              a todos os sistemas.
            </p>
          </Reveal>
        </div>

        <div>
          {MODEL.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.12}
              className={`hover-row border-linha ${index ? "border-t" : ""}`}
            >
              <article className="grid gap-x-10 gap-y-3 py-8 sm:grid-cols-[12rem_1fr]">
                <h3 className="display text-[1.5rem] leading-[1.15]">{item.title}</h3>
                <p className="text-[1.0625rem] leading-[1.6] text-ink-3">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
