import { Reveal, Rule } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

const STEPS = [
  {
    n: "01",
    title: "O contrato permanece",
    body: "Troque a URL base e o token. O resto continua. Rotas, dados, erros e avisos seguem os que o sistema já conhece.",
  },
  {
    n: "02",
    title: "Cada rota é testada antes",
    body: "O conector sobe com um provedor simulado, sem a credencial de produção. Dá para ler o guia e percorrer o fluxo antes de apontar para o provedor de verdade.",
  },
  {
    n: "03",
    title: "A mesma chamada, a mesma resposta",
    body: "Se a operação chega de novo, a resposta é a mesma. Se a resposta do provedor se perde no caminho, o conector procura o que já foi criado antes de abrir outro.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="shell flex flex-wrap gap-x-20 gap-y-14 pt-[clamp(2rem,5vw,4rem)] pb-[clamp(4rem,9vw,8rem)]"
    >
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
        <Reveal>
          <p className="eyebrow">Como funciona</p>
        </Reveal>
        <SplitTitle className="h2" text="Três coisas, sempre na mesma ordem." />
        <Reveal delay={0.15}>
          <p className="max-w-[460px] text-lg leading-[1.6] text-ink-2">
            Sem pressa para ligar o tráfego. O conector recebe a chamada, traduz
            e devolve no contrato que o sistema já conhece.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
        <pre
          role="img"
          aria-label="Exemplo: na configuração, só a URL base e o token mudam"
          className="hover-lift mt-5 overflow-x-auto rounded-[14px] bg-grafite px-[26px] py-6 font-mono text-[13px] leading-loose text-on-dark-soft"
        >
          <span className="text-pedra">.env{"\n"}</span>
          <span className="text-pedra">- API_BASE_URL=[provedor atual]{"\n"}</span>
          <span className="text-ceu">+ API_BASE_URL=[seu conector KT]{"\n"}</span>
          <span className="text-pedra">- API_TOKEN=[token atual]{"\n"}</span>
          <span className="text-ceu">+ API_TOKEN=[token do conector]{"\n"}</span>
          <span className="text-papel">{"  "}rotas, dados, erros, avisos{"    "}sem alteração</span>
        </pre>
        </Reveal>
      </div>
      <div className="min-w-0 flex-[1_1_420px]">
        <Rule />
        <ol>
          {STEPS.map((step, index) => (
            <li key={step.n} className="hover-row border-b border-linha">
              <Reveal delay={index * 0.12} className="flex gap-7 py-8">
                <span className="pt-2 font-mono text-[13px] text-ink-3">{step.n}</span>
                <div className="flex flex-col gap-2.5">
                  <h3 className="display text-[1.625rem] leading-[1.15]">{step.title}</h3>
                  <p className="text-[0.97rem] leading-[1.65] text-ink-3">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
