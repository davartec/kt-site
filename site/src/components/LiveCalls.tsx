"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE } from "./Reveal";

const CALLS = [
  { method: "POST", route: "/propostas", ms: 84 },
  { method: "GET", route: "/pix/chaves", ms: 31 },
  { method: "POST", route: "/pix/cobrancas", ms: 67 },
  { method: "GET", route: "/propostas/{id}", ms: 28 },
  { method: "POST", route: "/simulacoes", ms: 92 },
  { method: "POST", route: "/pix/devolucoes", ms: 58 },
  { method: "GET", route: "/boletos/{id}", ms: 36 },
];

// Cinco linhas legíveis; as demais ficam sob a máscara, onde a saída não aparece.
const VISIBLE = 9;
const EVERY_MS = 1900;
const TRAVEL_S = 1.3;

type Row = { id: number; call: (typeof CALLS)[number]; done: boolean };

const initialRows = (): Row[] =>
  Array.from({ length: VISIBLE }, (_, i) => ({
    id: i,
    call: CALLS[i % CALLS.length],
    done: true,
  })).reverse();

/**
 * Simulação das chamadas passando pelo conector: cada linha entra pelo
 * topo, um ponto atravessa a tradução e a resposta chega no mesmo contrato.
 */
export function LiveCalls() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [rows, setRows] = useState<Row[]>(initialRows);

  useEffect(() => {
    if (!inView || reduce) return;
    let next = rows[0].id + 1;
    const timers: number[] = [];
    const tick = () => {
      const id = next++;
      setRows((prev) =>
        [{ id, call: CALLS[id % CALLS.length], done: false }, ...prev].slice(0, VISIBLE),
      );
      timers.push(
        window.setTimeout(() => {
          setRows((prev) => prev.map((r) => (r.id === id ? { ...r, done: true } : r)));
        }, TRAVEL_S * 1000),
      );
    };
    tick();
    const interval = window.setInterval(tick, EVERY_MS);
    return () => {
      window.clearInterval(interval);
      timers.forEach((t) => window.clearTimeout(t));
      // Nenhuma linha fica presa em "traduzindo" quando a seção sai da tela.
      setRows((prev) => prev.map((r) => (r.done ? r : { ...r, done: true })));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Simulação: chamadas no contrato atual passam pelo conector KT e voltam com a mesma resposta"
      className="relative min-w-0 flex-1 font-mono text-on-dark-soft"
    >
      <ul className="h-[calc(4*4.25rem)] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent_90%)] lg:absolute lg:inset-0 lg:h-auto">
        <AnimatePresence initial={false}>
          {rows.map((row, index) => (
            <motion.li
              key={row.id}
              layout
              initial={{ opacity: 0, y: -28, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="flex h-[4.25rem] items-center gap-2.5 sm:gap-6 lg:h-[6.5rem]"
            >
              <span className="w-9 flex-none text-[11px] tracking-[0.06em] text-pedra sm:w-12 sm:text-[14px]">
                {row.call.method}
              </span>
              <span
                className={`flex-none text-[15px] transition-colors duration-700 sm:text-[1.5rem] ${
                  index === 0 ? "text-papel" : "text-on-dark-soft"
                }`}
              >
                {row.call.route}
              </span>
              <span className="relative h-px min-w-3 flex-1 bg-papel/10">
                <motion.span
                  className="absolute inset-0 origin-left bg-gradient-to-r from-accent/10 to-accent/60"
                  initial={row.done ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: TRAVEL_S, ease: EASE }}
                />
                {!row.done && (
                  <motion.span
                    className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_4px_rgba(143,164,255,0.5)]"
                    initial={{ left: "0%" }}
                    animate={{ left: "100%" }}
                    transition={{ duration: TRAVEL_S, ease: EASE }}
                  />
                )}
              </span>
              <span className="relative h-6 w-[5.25rem] flex-none text-right text-[11px] leading-6 tabular-nums sm:w-[7.5rem] sm:text-[16px]">
                <motion.span
                  className="absolute inset-0 text-pedra"
                  initial={false}
                  animate={{ opacity: row.done ? 0 : 1 }}
                  transition={{ duration: 0.4 }}
                >
                  traduzindo
                </motion.span>
                <motion.span
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: row.done ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-ceu">200</span>
                  <span className="text-pedra"> · {row.call.ms} ms</span>
                </motion.span>
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

    </div>
  );
}
