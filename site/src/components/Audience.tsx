import { Reveal, Rule } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

const ITEMS = [
  {
    title: "Quem já tem a integração",
    body: "O sistema continua chamando o contrato de crédito ou de Pix que já conhece. Mudar de provedor não pede uma integração nova.",
  },
  {
    title: "Quem acompanha a troca",
    body: "O guia marca, rota a rota, o que passa direto, o que muda e o que ainda não existe no provedor de destino. A ativação vem depois dessa conferência.",
  },
];

export function Audience() {
  return (
    <section id="para-quem" className="shell flex flex-col gap-14 pt-[clamp(1rem,3vw,3rem)]">
      <div className="flex flex-col gap-5">
        <Reveal>
          <p className="eyebrow">Para quem</p>
        </Reveal>
        <SplitTitle
          className="h2 max-w-[900px]"
          text="Feito para quem já está no jogo, e para quem acompanha a troca."
        />
      </div>
      <div>
        <Rule />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-20">
          {ITEMS.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.12} className="hover-row border-b border-linha">
              <article className="flex flex-col gap-3.5 pt-8 pb-10">
                <h3 className="display text-[1.75rem]">{item.title}</h3>
                <p className="max-w-[460px] leading-[1.65] text-ink-3">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
