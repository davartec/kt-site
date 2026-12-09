import { Reveal } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

/** Frase entre o hero e o fluxo, no palco escuro; as ondas do hero morrem na metade dela. */
export function About() {
  return (
    <div
      id="o-que-fazemos"
      className="shell @container relative flex scroll-mt-24 flex-col items-center gap-5 pt-[clamp(3rem,6vw,5rem)] pb-[clamp(1.5rem,3vw,2.5rem)] text-center text-papel"
    >
      <SplitTitle
        className="h2 max-w-none whitespace-nowrap text-[clamp(0.7rem,3.85cqi,2.95rem)]"
        text="Seu sistema aponta para KT e a gente resolve"
      />
      <Reveal delay={0.12}>
        <p className="max-w-[600px] text-lg leading-[1.6] text-on-dark-soft">
          O software da KT fica entre o sistema de quem integra e o provedor
          financeiro. Traduz a chamada, devolve no formato que o sistema já
          espera.
        </p>
      </Reveal>
    </div>
  );
}
