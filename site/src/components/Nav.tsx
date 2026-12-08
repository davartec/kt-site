"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#o-que-fazemos", label: "O que fazemos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#para-quem", label: "Para quem" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled
          ? "border-line bg-glass backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <a href="#topo" className="brand-mark text-[1.65rem] text-ink">
          kt<span className="brand-dot">.</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Seções">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#como-funciona"
            className="hidden text-sm font-medium text-ink-soft transition hover:text-accent-soft md:inline"
          >
            Ver demo
          </a>
          <a href="mailto:contato@kttech.io" className="btn-primary hidden sm:inline-flex">
            Falar com a KT
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-4 flex-col gap-1">
              <span className={`h-0.5 bg-ink transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`h-0.5 bg-ink transition ${open ? "opacity-0" : ""}`} />
              <span className={`h-0.5 bg-ink transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-paper/95 backdrop-blur-xl lg:hidden">
          <nav className="section-shell flex flex-col gap-1 py-3" aria-label="Mobile">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="mailto:contato@kttech.io"
              className="btn-primary mt-2"
              onClick={() => setOpen(false)}
            >
              Falar com a KT
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
