"use client";

import { motion } from "framer-motion";

export function Audience() {
  return (
    <section id="para-quem" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <p className="eyebrow">Para quem</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem] sm:leading-[1.05]">
            Feito para quem já está no jogo — e para quem acompanha a troca.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            {
              title: "Quem já tem a integração",
              body: "O sistema continua chamando o contrato de crédito ou de Pix que já conhece. Mudar de provedor não pede uma integração nova.",
            },
            {
              title: "Quem acompanha a troca",
              body: "O guia marca, rota a rota, o que passa direto, o que muda e o que ainda não existe no provedor de destino. A ativação vem depois dessa conferência.",
            },
          ].map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="panel p-6 sm:p-8"
            >
              <div className="mb-4 flex items-center gap-2">
                <span className="status-dot" />
                <span className="text-sm text-accent-soft">0{index + 1}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
                {item.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
