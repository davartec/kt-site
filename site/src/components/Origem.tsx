import { Reveal } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

const MODEL = [
  {
    title: "Análise de risco, PLD e Compliance",
    body: "Integração com Bureaus, análise de score e motores de risco. Aprova, reprova ou encaminha à mesa para análise humana, tudo de maneira clara e auditável.",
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

/**
 * Origem: título no claro à esquerda e os três itens num bloco escuro à
 * direita, do tamanho das metades de cima. O bloco sobe 4rem ao lado da
 * metade escura de CaaS, BaaS e KYs e emenda com ela, como o simulador faz.
 * Embaixo fecha arredondado e deixa uma faixa clara antes do rodapé, espelhando
 * a faixa que separa o fluxo do simulador lá em cima.
 */
export function Origem() {
  return (
    <section
      id="origem"
      className="relative grid scroll-mt-24 pb-[clamp(3rem,6vw,5rem)] lg:-mt-16 lg:grid-cols-2"
    >
      <div className="flex flex-col justify-center gap-6 py-[clamp(4rem,8vw,7rem)] pr-6 pl-[max(1.5rem,calc((100vw-1160px)/2))] lg:min-h-[calc(max(100svh,42rem)-9.5rem)] lg:pt-16 lg:pr-16 lg:pb-0">
        <SplitTitle
          className="h2 max-w-[13ch] text-[clamp(2.65rem,5.2vw,4.35rem)] leading-[1.22]"
          text="Todos os seus relacionamentos analisados com segurança e"
          accent="compliance"
        />
        <Reveal delay={0.15}>
          <p className="max-w-[460px] text-lg leading-[1.6] text-ink-2">
            Análise de risco, PLD e compliance num só lugar. KYC, KYP e demais
            KYs, parametrizados pela política de cada instituição.
          </p>
        </Reveal>
      </div>

      <div className="relative mx-4 flex flex-col justify-center rounded-[2rem] bg-grafite px-6 py-[clamp(3rem,7vw,6rem)] text-papel lg:mx-0 lg:min-h-[calc(max(100svh,42rem)-9.5rem)] lg:rounded-none lg:rounded-bl-[3rem] lg:pr-[max(1.5rem,calc((100vw-1160px)/2))] lg:pl-16">
        <span
          aria-hidden
          className="absolute bottom-full left-0 hidden size-12 bg-[radial-gradient(circle_at_100%_0,transparent_3rem,var(--grafite)_calc(3rem+0.5px))] lg:block"
        />
        {MODEL.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 0.12}
            className={`hover-row border-papel/15 ${index ? "border-t" : ""}`}
          >
            <article className="grid gap-x-10 gap-y-3 py-8 sm:grid-cols-[12rem_1fr]">
              <h3 className="display text-[1.5rem] leading-[1.15]">{item.title}</h3>
              <p className="text-[1.0625rem] leading-[1.6] text-on-dark-soft">{item.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
