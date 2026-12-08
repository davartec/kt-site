"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

type Step = {
  id: string;
  label: string;
  title: string;
  detail: string;
};

const STEPS: Step[] = [
  {
    id: "request",
    label: "01",
    title: "Request chega",
    detail: "POST /pix/cobranca · mesmo contrato do integrador",
  },
  {
    id: "translate",
    label: "02",
    title: "KT traduz",
    detail: "Conector mapeia rota, payload e erros para o provedor",
  },
  {
    id: "respond",
    label: "03",
    title: "Resposta familiar",
    detail: "Mesmo formato de dados, avisos e status de volta",
  },
  {
    id: "tested",
    label: "04",
    title: "Rota testada",
    detail: "Fluxo validado no provedor simulado antes do cutover",
  },
];

const LOOP_MS = 10000;
const STEP_MS = LOOP_MS / STEPS.length;

export function HeroVideoMock() {
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const elapsedRef = useRef(0);

  useEffect(() => {
    elapsedRef.current = elapsed;
  }, [elapsed]);

  useEffect(() => {
    if (!playing) return;

    const started = performance.now() - elapsedRef.current;
    let frame = 0;

    const tick = (now: number) => {
      const raw = (now - started) % LOOP_MS;
      const next = Number.isFinite(raw) ? (raw + LOOP_MS) % LOOP_MS : 0;
      elapsedRef.current = next;
      setElapsed(next);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const safeElapsed = Number.isFinite(elapsed)
    ? (((elapsed % LOOP_MS) + LOOP_MS) % LOOP_MS)
    : 0;
  const stepIndex = Math.min(
    STEPS.length - 1,
    Math.max(0, Math.floor(safeElapsed / STEP_MS)),
  );
  const step = STEPS[stepIndex] ?? STEPS[0];
  const progress = (safeElapsed / LOOP_MS) * 100;

  const packetX = useMemo(() => {
    const t = (safeElapsed % STEP_MS) / STEP_MS;
    if (stepIndex === 0) return 12 + t * 22;
    if (stepIndex === 1) return 38 + t * 22;
    if (stepIndex === 2) return 60 - t * 22;
    return 38 - t * 18;
  }, [safeElapsed, stepIndex]);

  return (
    <div className="relative w-full overflow-hidden rounded-[1.4rem] border border-white/10 bg-player shadow-[0_40px_90px_-36px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-2 border-b border-white/8 bg-[#15171c] px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <p className="ml-3 font-mono text-[11px] tracking-wide text-white/45">
          demo · conector KT
        </p>
      </div>

      <div className="relative min-h-[320px] bg-[radial-gradient(circle_at_18%_18%,rgba(47,75,255,0.28),transparent_42%),radial-gradient(circle_at_85%_8%,rgba(195,208,255,0.14),transparent_35%),linear-gradient(160deg,#0e0f14,#14161c_55%,#0b0c10)] p-4 sm:min-h-0 sm:aspect-[16/10] sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-accent-soft">
            Live migration path
          </p>
          <span className="rounded-full bg-white/8 px-2.5 py-1 font-mono text-[10px] text-white/60">
            sandbox
          </span>
        </div>

        <div className="relative grid min-h-[120px] grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5 sm:min-h-[58%] sm:gap-3">
          <Node
            label="Integrador"
            sub="API atual"
            active={stepIndex === 0 || stepIndex === 3}
          />
          <Rail active={stepIndex === 0 || stepIndex === 2} />
          <Node
            label="kt"
            sub="conector"
            accent
            active={stepIndex === 1 || stepIndex === 2}
          />
          <Rail active={stepIndex === 1 || stepIndex === 2} />
          <Node label="Provedor" sub="destino" active={stepIndex === 1} />

          <motion.div
            className="pointer-events-none absolute top-1/2 z-10 -translate-y-1/2"
            style={{ left: `${packetX}%` }}
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.1, repeat: Infinity }}
          >
            <div className="rounded-md border border-accent-soft/40 bg-accent/15 px-2 py-1 font-mono text-[10px] text-accent-soft shadow-[0_0_24px_rgba(47,75,255,0.35)]">
              {stepIndex <= 1 ? "REQ" : "RES"}
            </div>
          </motion.div>
        </div>

        <div className="mt-4 rounded-xl border border-white/8 bg-player-panel/80 p-3 sm:mt-5 sm:p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="flex items-start gap-3"
            >
              <span className="font-mono text-xs text-accent-soft">{step.label}</span>
              <div>
                <p className="font-display text-sm font-semibold text-white sm:text-base">
                  {step.title}
                </p>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-white/55 sm:text-xs">
                  {step.detail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-3 overflow-hidden rounded-lg border border-white/6 bg-black/25 p-3 font-mono text-[11px] leading-relaxed text-white/70 sm:text-xs">
            <p>
              <span className="text-accent-soft">POST</span>{" "}
              <span className="text-white">/pix/cobranca</span>
            </p>
            <p className="text-white/35">
              {stepIndex === 0 && "// integrador → kt. (contrato intacto)"}
              {stepIndex === 1 && "// kt. traduz para o provedor de destino"}
              {stepIndex === 2 && '// response: { "status": "criada" }'}
              {stepIndex === 3 &&
                "// checklist: rota ok · pronto p/ virar a chave"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-white/8 bg-[#0f1014] px-4 py-3">
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className="flex size-9 items-center justify-center rounded-full bg-accent text-white transition hover:bg-accent-deep"
          aria-label={playing ? "Pausar demo" : "Reproduzir demo"}
        >
          {playing ? (
            <span className="flex gap-0.5">
              <span className="h-3 w-[3px] rounded-sm bg-white" />
              <span className="h-3 w-[3px] rounded-sm bg-white" />
            </span>
          ) : (
            <span className="ml-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-white" />
          )}
        </button>

        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-accent-soft"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="font-mono text-[11px] text-white/45">
          0{stepIndex + 1}/04
        </span>
      </div>
    </div>
  );
}

function Node({
  label,
  sub,
  accent = false,
  active = false,
}: {
  label: string;
  sub: string;
  accent?: boolean;
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border px-2 py-3 text-center sm:px-3 sm:py-4 ${
        accent ? "border-accent/50 bg-accent/15" : "border-white/10 bg-white/5"
      } ${active ? "shadow-[0_0_0_1px_rgba(47,75,255,0.45)]" : ""}`}
    >
      <p
        className={`font-display text-sm font-semibold sm:text-base ${
          accent ? "text-white" : "text-white/90"
        }`}
      >
        {label}
        {accent ? <span className="text-accent">.</span> : null}
      </p>
      <p className="mt-1 font-mono text-[10px] text-white/40 sm:text-[11px]">
        {sub}
      </p>
    </div>
  );
}

function Rail({ active }: { active: boolean }) {
  return (
    <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
      <div
        className={`absolute inset-0 ${
          active
            ? "animate-[shimmer_1.2s_linear_infinite] bg-[linear-gradient(90deg,transparent,rgba(143,164,255,0.95),transparent)] bg-[length:200%_100%]"
            : "bg-white/15"
        }`}
      />
    </div>
  );
}
