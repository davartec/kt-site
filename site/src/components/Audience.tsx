import { Reveal } from "./Reveal";
import { Products } from "./WhatWeDo";

const ITEMS = [
  {
    title: "Quem já tem a integração",
    body: "O sistema continua chamando o contrato de crédito ou de Pix que já conhece. Mudar de provedor não pede uma integração nova.",
  },
  {
    title: "Quem acompanha a troca",
    body: "O guia marca, rota a rota, o que passa direto, o que muda e o que ainda não existe no provedor de destino. A ativação vem depois dessa conferência.",
  },
  {
    title: "O modelo",
    body: "O integrador passa a chamar o conector no lugar do endereço antigo. A KT constrói e opera esse serviço, em crédito e em Pix, do mesmo jeito: o contrato na entrada, a tradução no meio, o provedor na saída.",
  },
];

/** Metade escura com Crédito, Pix e Fluxo; metade clara com para quem serve. */
export function Audience() {
  return (
    <section className="relative grid lg:-mt-16 lg:grid-cols-2 lg:pb-[clamp(3rem,6vw,5rem)]">
      {/* Metade escura: sobe 4rem por baixo do cartão das chamadas e forma com
          ele uma peça só; as duas curvas côncavas fazem a emenda. Embaixo fecha
          arredondada, com um respiro claro antes do Contato. */}
      <div className="flex flex-col justify-center relative rounded-t-[2rem] bg-grafite py-[clamp(3rem,7vw,6rem)] pr-6 pl-[max(1.5rem,calc((100vw-1160px)/2))] text-papel lg:h-[calc(max(100svh,42rem)-9.5rem)] lg:rounded-none lg:rounded-br-[3rem] lg:pr-16">
        <span
          aria-hidden
          className="absolute right-0 bottom-full hidden size-12 bg-[radial-gradient(circle_at_0_0,transparent_3rem,var(--grafite)_calc(3rem+0.5px))] lg:block"
        />
        <span
          aria-hidden
          className="absolute top-16 left-full hidden size-12 bg-[radial-gradient(circle_at_100%_100%,transparent_3rem,var(--grafite)_calc(3rem+0.5px))] lg:block"
        />
        <Products />
      </div>

      <div
        id="para-quem"
        className="scroll-mt-24 py-[clamp(4rem,8vw,7rem)] lg:flex lg:min-h-[calc(max(100svh,42rem)-9.5rem)] lg:flex-col lg:justify-center lg:pt-16 lg:pb-0 pr-[max(1.5rem,calc((100vw-1160px)/2))] pl-6 max-lg:bg-papel lg:pl-16"
      >
        {ITEMS.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 0.12}
            className={`hover-row border-linha ${index ? "border-t" : ""}`}
          >
            <article className="grid gap-x-10 gap-y-3 py-9 sm:grid-cols-[12rem_1fr] lg:py-7">
              <h3 className="display text-[1.5rem] leading-[1.15]">{item.title}</h3>
              <p className="text-[1.0625rem] leading-[1.6] text-ink-3">{item.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
