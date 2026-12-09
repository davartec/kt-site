"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./Reveal";

const word = {
  hidden: { y: "118%", rotate: 4 },
  show: { y: 0, rotate: 0, transition: { duration: 1, ease: EASE } },
};

/** Título que entra palavra por palavra, de baixo de uma máscara. */
export function SplitTitle({
  as = "h2",
  text,
  accent,
  className,
  delay = 0,
  eager = false,
}: {
  as?: "h1" | "h2";
  text: string;
  /** Palavras finais no azul da marca. */
  accent?: string;
  className?: string;
  delay?: number;
  /** Anima ao carregar, mesmo fora da tela (usado na abertura do hero). */
  eager?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as;
  const MotionTag = motion[as];
  const words = [
    ...text.split(" ").map((value) => ({ value, accent: false })),
    ...(accent ? accent.split(" ").map((value) => ({ value, accent: true })) : []),
  ];

  if (reduce) {
    return (
      <Tag className={className}>
        {text} {accent ? <span className="text-accent">{accent}</span> : null}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      aria-label={accent ? `${text} ${accent}` : text}
      initial="hidden"
      animate={eager ? "show" : undefined}
      whileInView={eager ? undefined : "show"}
      viewport={{ once: true, amount: 0.5 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.06, delayChildren: delay } },
      }}
    >
      {words.map((item, index) => (
        <span key={index} aria-hidden>
          <span className="-mx-[0.05em] -mt-[0.12em] -mb-[0.16em] inline-block overflow-hidden px-[0.05em] pt-[0.12em] pb-[0.16em] align-bottom">
            <motion.span
              variants={word}
              className={`inline-block origin-bottom-left ${item.accent ? "text-accent" : ""}`}
            >
              {item.value}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </MotionTag>
  );
}
