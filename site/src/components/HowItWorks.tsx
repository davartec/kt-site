"use client";

import { motion } from "framer-motion";
import { HeroVideoMock } from "./HeroVideoMock";

const STEPS = [
  {
    n: "01",
    title: "O contrato permanece",
    body: "Troque a URL base e o token. O resto continua. Rotas, dados, erros e avisos seguem os que o sistema já conhece.",
  },
  {
    n: "02",
    title: "Cada rota é testada antes",
    body: "O conector sobe com um provedor simulado, sem a credencial de produção. Dá para ler o guia e percorrer o fluxo antes de apontar para o provedor de verdade.",
  },
  {
    n: "03",
    title: "A mesma chamada, a mesma resposta",
    body: "Se a operação chega de novo, a resposta é a mesma. Se a resposta do provedor se perde no caminho, o conector procura o que já foi criado antes de abrir outro.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="section-shell">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="max-w-xl"
          >
            <p className="eyebrow">Como funciona</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem] sm:leading-[1.05]">
              Três coisas, sempre na mesma ordem.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              Sem pressa para ligar o tráfego. O conector recebe a chamada,
              traduz e devolve no contrato que o sistema já conhece.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-10 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(70,72,78,0.45),rgba(47,75,255,0.14)_45%,transparent_70%)] blur-[56px]"
            />
            <HeroVideoMock />
          </motion.div>
        </div>

        <ol className="mt-14 space-y-0">
          {STEPS.map((step, index) => (
            <motion.li
              key={step.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="grid gap-3 border-t border-line py-8 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-8"
            >
              <p className="font-mono text-sm text-accent-soft">{step.n}</p>
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
                  {step.body}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
