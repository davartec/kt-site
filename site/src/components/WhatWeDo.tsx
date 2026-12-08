"use client";

import { motion } from "framer-motion";

export function WhatWeDo() {
  return (
    <section id="o-que-fazemos" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="eyebrow">O que fazemos</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem] sm:leading-[1.05]">
            O contrato permanece. Muda o endereço.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            O software da KT fica entre o sistema de quem integra e o provedor
            financeiro. Traduz a chamada, devolve no formato que o sistema já
            espera.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Crédito",
              body: "Simulação, proposta, assinatura, liberação, boletos e cobrança por Pix. O conector recebe no contrato que o integrador já usa e responde no mesmo formato.",
            },
            {
              title: "Pix",
              body: "Chaves, transferência, QR Code, recebimento, devolução e os avisos que o sistema já espera. Separa o que passa direto e o que o destino ainda não cobre.",
            },
            {
              title: "Fluxo",
              body: "Contrato in → tradução KT → provedor out. Crédito e Pix no destino, com a mesma superfície de API na entrada.",
            },
          ].map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="panel p-6 sm:p-7"
            >
              <div className="flex items-center gap-2">
                <span className="status-dot" />
                <p className="font-mono text-xs text-accent-soft">0{index + 1}</p>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                {item.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
