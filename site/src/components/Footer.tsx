"use client";

import { useState } from "react";

const NAV = [
  { href: "#o-que-fazemos", label: "O que fazemos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#para-quem", label: "Para quem" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export function Footer() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("contato@kttech.io");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:contato@kttech.io";
    }
  }

  return (
    <footer className="relative border-t border-line pt-14 pb-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr_0.9fr]">
          <div>
            <a href="#topo" className="brand-mark text-3xl text-ink">
              kt<span className="brand-dot">.</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              Confiança de banco, ritmo de startup. A gente cuida da migração
              de crédito e Pix sem reescrever a integração.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="mailto:contato@kttech.io" className="btn-primary">
                Falar com a KT
              </a>
              <a href="#como-funciona" className="btn-ghost">
                Ver demo
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-ink">Navegar</p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink-soft transition hover:text-accent-soft"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-ink">Fale com a gente</p>
            <div className="mt-4 space-y-3">
              <a
                href="mailto:contato@kttech.io"
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface/60 px-4 py-3 text-sm text-ink transition hover:border-accent/40 hover:bg-surface"
              >
                <span>
                  <span className="block text-xs text-ink-soft">E-mail</span>
                  contato@kttech.io
                </span>
                <span className="text-accent-soft" aria-hidden>
                  →
                </span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-surface/60 px-4 py-3 text-left text-sm text-ink transition hover:border-accent/40 hover:bg-surface"
              >
                <span>
                  <span className="block text-xs text-ink-soft">Atalho</span>
                  {copied ? "E-mail copiado" : "Copiar e-mail"}
                </span>
                <span className="text-accent-soft" aria-hidden>
                  {copied ? "✓" : "⧉"}
                </span>
              </button>

              <a
                href="#topo"
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface/60 px-4 py-3 text-sm text-ink transition hover:border-accent/40 hover:bg-surface"
              >
                <span>
                  <span className="block text-xs text-ink-soft">Voltar</span>
                  Ir para o topo
                </span>
                <span className="text-accent-soft" aria-hidden>
                  ↑
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1">
            <p className="text-xs text-ink-soft">
              © 2026 kt. · Confiança de banco, ritmo de startup.
            </p>
            <p className="max-w-full text-xs leading-relaxed text-ink-soft">
              KT TECNOLOGIAS LTDA · CNPJ 69.134.697/0001-90
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-ink-soft">
            <a href="#contato" className="transition hover:text-accent-soft">
              Contato
            </a>
            <a href="mailto:contato@kttech.io" className="transition hover:text-accent-soft">
              contato@kttech.io
            </a>
            <a href="#como-funciona" className="transition hover:text-accent-soft">
              Demo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
