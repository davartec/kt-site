import { Reveal } from "./Reveal";
import { Products } from "./WhatWeDo";

const ITEMS = [
  {
    title: "Quem não está integrado ou com a integração parada do lado do provedor",
    body: "O sistema da KT é o seu melhor amigo, ele garante que sua operação continue operante sem grandes alterações do seu lado.",
  },
  {
    title: "Quem já tem a integração e avalia uma migração",
    body: "O seu sistema permanece com os mesmos contratos de API que já conhece. Assim, mudar de provedor é muito mais rápido e fácil, pois não pede uma nova integração do zero.",
  },
  {
    title: "O modelo e a sua vantagem",
    body: "Mais agilidade e facilidade na integração, tanto para o provedor financeiro quanto para o integrador, que passam a se conectar com a KT no lugar do endereço antigo, com o mesmo contrato de API na entrada e na saída.",
  },
];

/** Metade escura com Crédito, Pix e Fluxo; metade clara com para quem serve. */
export function Audience() {
  return (
    <section className="relative grid lg:-mt-16 lg:grid-cols-2">
      {/* Metade escura: sobe 4rem por baixo do cartão das chamadas e forma com
          ele uma peça só; as curvas côncavas fazem a emenda. Embaixo, a mesma
          emenda se repete com a metade escura da Origem, do outro lado. */}
      <div
        id="servicos"
        className="flex scroll-mt-24 flex-col justify-center relative rounded-t-[2rem] bg-grafite py-[clamp(3rem,7vw,6rem)] pr-6 pl-[max(1.5rem,calc((100vw-1160px)/2))] text-papel lg:min-h-[calc(max(100svh,42rem)-9.5rem)] lg:rounded-none lg:pr-16"
      >
        <span
          aria-hidden
          className="absolute right-0 bottom-full hidden size-12 bg-[radial-gradient(circle_at_0_0,transparent_3rem,var(--grafite)_calc(3rem+0.5px))] lg:block"
        />
        <span
          aria-hidden
          className="absolute top-full right-0 z-10 hidden size-12 bg-[radial-gradient(circle_at_0_100%,transparent_3rem,var(--grafite)_calc(3rem+0.5px))] lg:block"
        />
        <Products />
      </div>

      <div
        id="para-quem"
        className="scroll-mt-24 py-[clamp(4rem,8vw,7rem)] lg:flex lg:min-h-[calc(max(100svh,42rem)-9.5rem)] lg:flex-col lg:justify-center lg:py-16 pr-[max(1.5rem,calc((100vw-1160px)/2))] pl-6 max-lg:bg-papel lg:pl-16"
      >
        {ITEMS.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 0.12}
            className={`hover-row border-linha ${index ? "border-t" : ""}`}
          >
            <article className="grid gap-x-10 gap-y-3 py-9 sm:grid-cols-[12rem_1fr] lg:py-6">
              <h3 className="display text-[1.5rem] leading-[1.15]">{item.title}</h3>
              <p className="text-[1.0625rem] leading-[1.6] text-ink-3">{item.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
