import { Reveal } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

/** Contato: título e, logo abaixo, o e-mail. */
export function Contact() {
  return (
    <section id="contato">
      <div className="shell flex flex-col items-start gap-5 py-[clamp(2.25rem,4vw,3.25rem)]">
        <SplitTitle
          className="display text-[clamp(2.25rem,4.6vw,4rem)] leading-none tracking-[-0.04em]"
          text="Fale conosco"
        />
        <Reveal delay={0.35}>
          <a
            href="mailto:contato@kttech.io"
            className="link-arrow min-h-12 border-b border-papel/30 pb-1.5 text-[clamp(1.25rem,2.2vw,1.75rem)] !font-medium tracking-[-0.01em] transition-colors hover:border-accent hover:text-accent"
          >
            contato@kttech.io <span aria-hidden>→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
