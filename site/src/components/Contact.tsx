"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE, Reveal } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

export function Contact() {
  const reduce = useReducedMotion();

  return (
    <section id="contato" className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 grid w-[min(14vw,150px)] grid-cols-[5fr_4fr]"
      >
        {["bg-accent", "bg-ceu"].map((color, index) => (
          <motion.span
            key={color}
            className={`origin-top ${color}`}
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.3, delay: index * 0.15, ease: EASE }}
          />
        ))}
      </div>
      <div className="shell py-[clamp(5rem,10vw,9rem)]">
        <div className="flex flex-col gap-6 pr-[min(14vw,150px)]">
          <Reveal>
            <p className="eyebrow !text-accent">Contato</p>
          </Reveal>
          <SplitTitle
            className="display text-[clamp(2.5rem,6vw,5.25rem)] leading-none tracking-[-0.04em]"
            text="Escreva para a KT."
          />
          <Reveal delay={0.2}>
            <p className="max-w-[480px] text-lg leading-[1.6] text-on-dark-soft">
              A conversa começa pelo que a sua integração já faz hoje.
            </p>
          </Reveal>
          <Reveal delay={0.35} className="self-start">
          <a
            href="mailto:contato@kttech.io"
            className="link-arrow mt-4 min-h-12 border-b border-papel pb-1.5 text-[clamp(1.25rem,2.4vw,1.875rem)] !font-medium tracking-[-0.01em] transition-colors hover:border-accent hover:text-accent"
          >
            contato@kttech.io <span aria-hidden>→</span>
          </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
