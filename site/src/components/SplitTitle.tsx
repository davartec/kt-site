"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./Reveal";

const word = {
  hidden: { y: "118%", rotate: 4 },
  show: { y: 0, rotate: 0, transition: { duration: 1, ease: EASE } },
};

function tokenize(text: string) {
  return text.split(" ").filter(Boolean).flatMap((chunk) => {
    const split = chunk.match(/^(.*?)([.,!?;:]+)$/);
    if (split?.[1]) return [split[1], split[2]];
    return [chunk];
  });
}

function glued(value: string) {
  return /^[.,!?;:]+$/.test(value);
}

function markAccents(text: string, phrases: string[]) {
  const words = tokenize(text).map((value) => ({ value, accent: false }));
  const sequences = phrases
    .map((phrase) => tokenize(phrase))
    .filter((parts) => parts.length > 0)
    .sort((a, b) => b.length - a.length);

  for (let index = 0; index < words.length; index++) {
    const match = sequences.find((parts) =>
      parts.every((part, offset) => words[index + offset]?.value === part),
    );
    if (!match) continue;
    for (let offset = 0; offset < match.length; offset++) words[index + offset].accent = true;
    index += match.length - 1;
  }

  return words;
}

/** Título que entra palavra por palavra, de baixo de uma máscara. */
export function SplitTitle({
  as = "h2",
  text,
  accent,
  accents = [],
  className,
  delay = 0,
  eager = false,
}: {
  as?: "h1" | "h2";
  text: string;
  /** Palavras finais no azul da marca. */
  accent?: string;
  /** Trechos no azul da marca, em qualquer ponto da frase. */
  accents?: string[];
  className?: string;
  delay?: number;
  /** Anima ao carregar, mesmo fora da tela (usado na abertura do hero). */
  eager?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as;
  const MotionTag = motion[as];
  const trailing = accent ? tokenize(accent) : [];
  const words = markAccents([text, ...trailing].join(" "), accents);
  for (let index = words.length - trailing.length; index < words.length; index++) {
    words[index].accent = true;
  }

  if (reduce) {
    return (
      <Tag className={className}>
        {words.map((item, index) => (
          <span key={index}>
            {index > 0 && !glued(item.value) ? " " : null}
            {item.accent ? <span className="text-accent">{item.value}</span> : item.value}
          </span>
        ))}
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
          </span>
          {words[index + 1] && glued(words[index + 1].value) ? null : " "}
        </span>
      ))}
    </MotionTag>
  );
}
