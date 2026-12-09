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
    title: "Monitoramento de eventos em tempo real",
    body: "KYs, cadastro e transacional em uma rede de barramento comum e parametrizável. Cada evento fica gravado em um histórico auditável e imutável.",
  },
];

/** Origem: análise de risco, PLD, compliance e KYs, numa seção toda clara. */
export function Origem() {
  return (
    <section
      id="origem"
      className="shell scroll-mt-24 pt-[clamp(1.25rem,3vw,2.25rem)] pb-[clamp(4rem,9vw,8rem)]"
    >
      <div className="grid items-stretch gap-x-20 gap-y-10 lg:grid-cols-2">
        <div className="flex h-full flex-col justify-between gap-5">
          <SplitTitle
            className="h2 max-w-[13ch] text-[clamp(2.65rem,5.2vw,4.35rem)] leading-[1.22]"
            text="Todos os seus relacionamentos analisados com segurança e"
            accent="compliance"
          />
          <Reveal delay={0.15}>
            <p className="max-w-[460px] text-lg leading-[1.6] text-ink-2">
              Análise de risco, PLD e compliance num só lugar. KYC, KYP e demais
              KYs, parametrizados pela política de cada instituição e conectados
              a todos os sistemas.
            </p>
          </Reveal>
        </div>

        <div className="flex h-full flex-col justify-between">
          {MODEL.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.12}
              className={`hover-row border-linha ${index ? "border-t" : ""}`}
            >
              <article
                className={`grid gap-x-10 gap-y-3 sm:grid-cols-[12rem_1fr] ${index === 0 ? "pt-0 pb-8" : index === MODEL.length - 1 ? "pt-8 pb-0" : "py-8"}`}
              >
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
