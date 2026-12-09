"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Bloco que sobe e ganha foco ao entrar na tela. */
export function Reveal({
  children,
  className,
  delay = 0,
  eager = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Anima ao carregar, mesmo fora da tela (usado na abertura do hero). */
  eager?: boolean;
}) {
  const reduce = useReducedMotion();
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(8px)" }}
      animate={eager ? shown : undefined}
      whileInView={eager ? undefined : shown}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Linha fina que se desenha da esquerda para a direita. */
export function Rule({ className = "bg-grafite" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className={`h-px origin-left ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.4, ease: EASE }}
    />
  );
}
