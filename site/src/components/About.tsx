import { Reveal } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

/** Frase logo abaixo do fluxo de ida e volta, ainda no escuro. */
export function About() {
  return (
    <div
      id="o-que-fazemos"
      className="shell @container flex scroll-mt-24 flex-col items-center gap-5 pt-[clamp(1rem,2vw,2rem)] text-center"
    >
      <SplitTitle
        className="h2 max-w-none whitespace-nowrap text-[clamp(0.7rem,3.85cqi,2.95rem)]"
        text="Seu sistema aponta para KT e a gente resolve!"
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
