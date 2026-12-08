"use client";

import { motion } from "framer-motion";
import { BrandPeopleMock } from "./BrandPeopleMock";

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pb-16 pt-8 sm:pb-24 sm:pt-14">
      <div className="section-shell relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="brand-mark text-[clamp(2.8rem,8vw,4.8rem)] leading-none text-ink">
              kt<span className="brand-dot">.</span>
            </p>

            <h1 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] text-ink">
              Calma: a gente cuida da migração.
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              Confiança de banco, ritmo de startup. Quem já integra crédito ou
              Pix continua nas mesmas rotas — a KT traduz para o novo provedor.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="mailto:contato@kttech.io" className="btn-primary">
                Começar migração
              </a>
              <a href="#como-funciona" className="btn-play">
                <span className="inline-flex size-8 items-center justify-center rounded-full border border-line bg-surface">
                  <span className="ml-0.5 border-y-[5px] border-l-[8px] border-y-transparent border-l-ink" />
                </span>
                Ver rotas
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-14 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(70,72,78,0.55),rgba(47,75,255,0.18)_45%,transparent_70%)] blur-[64px]"
            />
            <BrandPeopleMock />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
