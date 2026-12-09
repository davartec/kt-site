const NAV = [
  { href: "#o-que-fazemos", label: "O que fazemos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#para-quem", label: "Para quem" },
  { href: "#sobre", label: "Sobre" },
  { href: "#topo", label: "Topo ↑" },
];

export function Footer() {
  return (
    <footer className="border-t border-papel/15">
      <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pt-9 pb-11">
        <div className="flex items-center gap-3">
          <a
            href="#topo"
            aria-label="kt. voltar ao topo"
            className="display text-[42px] leading-none"
          >
            kt<span className="text-accent">.</span>
          </a>
          <p className="text-[13px] leading-[1.6] text-on-dark-soft">
            © 2026 kt. · Confiança de banco, ritmo de startup.
            <br />
            KT TECNOLOGIAS LTDA · CNPJ 69.134.697/0001-90
          </p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-7 gap-y-2 text-[13px]">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center text-on-dark-soft transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
