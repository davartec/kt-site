"use client";

import { useEffect, useRef } from "react";

const RINGS = 16;
const BURST = 5;
const ACCENT = "143,164,255";

/**
 * Ondas que saem do ponto da logo e se espalham por todo o topo escuro.
 * O centro é o elemento marcado com `data-kt-dot`.
 *
 * O canvas cobre o hero e a faixa escura de "O que fazemos" de uma vez, para
 * o escuro ser um só. Ele nunca muda de tamanho: quem recorta a forma (tela
 * cheia na abertura, depois um "L") é o clip-path `.stage-rings` do CSS.
 */
export function HeroRings() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = document.querySelector<HTMLElement>("[data-kt-dot]");
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let time = 0;
    let visible = true;
    // As ondas só saem depois do clique do ponto (animação CSS `dot-click`).
    let started = reduce;
    let startAt = 0;
    const click = reduce ? undefined : dot?.getAnimations?.()[0];
    const clickTiming = click?.effect?.getComputedTiming();
    // Soltam no momento em que o ponto "solta" o clique, não no fim dele.
    const releaseAt =
      (clickTiming?.delay ?? 0) + Number(clickTiming?.duration ?? 0) * 0.5;

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Redimensionar apaga o canvas: redesenha na hora para não piscar.
      draw();
    };

    const draw = () => {
      const box = canvas.getBoundingClientRect();
      const mark = dot?.getBoundingClientRect();
      const cx = mark?.width ? mark.left + mark.width / 2 - box.left : width * 0.72;
      const cy = mark?.width ? mark.top + mark.height / 2 - box.top : height * 0.45;
      const r0 = mark?.width ? mark.width / 2 : 30;
      const max = Math.max(
        Math.hypot(cx, cy),
        Math.hypot(width - cx, cy),
        Math.hypot(cx, height - cy),
        Math.hypot(width - cx, height - cy),
      );

      ctx.clearRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(cx, cy, r0, cx, cy, max * 0.55);
      glow.addColorStop(0, `rgba(${ACCENT},0.2)`);
      glow.addColorStop(0.35, `rgba(${ACCENT},0.06)`);
      glow.addColorStop(1, `rgba(${ACCENT},0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      if (!started) {
        const released =
          !click || click.playState === "finished" || Number(click.currentTime) >= releaseAt;
        if (!released) return;
        started = true;
        startAt = time;
      }

      // Abertura: poucas ondas, lentas e suaves, uma atrás da outra até as bordas.
      const since = time - startAt;
      let front = reduce ? 1 : 0;
      ctx.strokeStyle = `rgb(${ACCENT})`;
      for (let k = 0; !reduce && k < BURST; k++) {
        const age = since - k * 0.5;
        if (age <= 0) break;
        const progress = Math.min(1, age / 4.2);
        // Abre macio e vai perdendo velocidade, como onda em água parada.
        const eased = Math.sin(progress * (Math.PI / 2));
        if (k === 0) front = eased;
        if (progress >= 1) continue;
        const birth = Math.min(1, progress * 7);
        const strength = birth * Math.pow(1 - progress, 1.5) * (1 - k * 0.12);
        ctx.beginPath();
        ctx.arc(cx, cy, r0 + eased * (max - r0), 0, Math.PI * 2);
        ctx.globalAlpha = strength * 0.07;
        ctx.lineWidth = 40;
        ctx.stroke();
        ctx.globalAlpha = strength * 0.55;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
      const phase = (time * 0.045) % 1;
      for (let i = 0; i < RINGS; i++) {
        const f = (i + phase) / RINGS;
        // Espaçamento cresce para fora; a onda nasce e some sem degrau.
        const reach = Math.pow(f, 1.35);
        if (reach > front) continue;
        const radius = r0 + reach * (max - r0);
        const alpha =
          Math.sin(Math.min(1, f * 5) * (Math.PI / 2)) *
          Math.pow(1 - f, 2.2) *
          Math.min(1, (front - reach) * 3);
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.globalAlpha = alpha * 0.07;
        ctx.lineWidth = 18;
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.5;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      time += last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      draw();
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    resize();
    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !reduce) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    watcher.observe(canvas);
    document.fonts?.ready.then(() => reduce && draw());

    return () => {
      cancelAnimationFrame(raf);
      resizer.disconnect();
      watcher.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="stage-rings pointer-events-none absolute inset-0 block size-full"
    />
  );
}
