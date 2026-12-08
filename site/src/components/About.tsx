"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="sobre" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
          >
            <p className="eyebrow">Sobre a KT</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem] sm:leading-[1.05]">
              Software que preserva o contrato.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="space-y-5 text-base leading-relaxed text-ink-soft"
          >
            <p>
              A KT é uma empresa de tecnologia. O produto é software: conectores
              que preservam o contrato de API e operam a tradução para o
              provedor.
            </p>
            <p>
              A KT não é uma instituição de pagamento. O crédito e o Pix
              acontecem no provedor de destino. O que a KT entrega é a camada
              que o integrador chama, o guia da migração e a operação dessa
              rota.
            </p>
            <div className="panel p-5 sm:p-6">
              <h3 className="font-display text-xl font-semibold text-ink">
                O modelo
              </h3>
              <p className="mt-3 text-sm leading-relaxed sm:text-base">
                O integrador passa a chamar o conector no lugar do endereço
                antigo. A KT constrói e opera esse serviço, em crédito e em Pix,
                do mesmo jeito: o contrato na entrada, a tradução no meio, o
                provedor na saída.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
