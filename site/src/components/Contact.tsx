"use client";

import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contato" className="pb-10 pt-10 sm:pb-16 sm:pt-14">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[1.75rem] border border-line bg-[radial-gradient(circle_at_top_right,rgba(47,75,255,0.22),transparent_42%),linear-gradient(160deg,#18191d,#111214)] px-6 py-12 sm:px-10 sm:py-16"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[18%] grid-cols-[5fr_4fr] sm:grid"
          >
            <span className="bg-cobalto/90" />
            <span className="bg-ceu/90" />
          </div>

          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:pr-28">
            <div>
              <p className="eyebrow">Contato</p>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.75rem] sm:leading-[1.05]">
                Escreva para a KT.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">
                A conversa começa pelo que a sua integração já faz hoje.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <a href="mailto:contato@kttech.io" className="btn-primary">
                contato@kttech.io
              </a>
              <a href="#como-funciona" className="btn-ghost">
                Ver como funciona
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
