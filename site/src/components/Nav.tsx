const LINKS = [
  { href: "#o-que-fazemos", label: "O que fazemos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre-nos", label: "Sobre a KT" },
];

/**
 * Fica por cima do topo escuro do palco; o cartão claro do hero começa
 * logo abaixo dele.
 */
export function Nav() {
  return (
    <header className="nav-in absolute inset-x-0 top-0">
      <div className="shell flex items-center gap-10 py-7">
        <a href="#topo" aria-label="kt. início" className="display text-3xl leading-none text-papel">
          kt<span className="text-accent">.</span>
        </a>
        <nav
          className="hidden gap-8 text-sm font-medium text-on-dark-soft lg:flex"
          aria-label="Seções"
        >
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover-underline transition-colors hover:text-papel">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:contato@kttech.io"
          className="btn ml-auto min-h-11 bg-papel px-5 text-sm text-grafite hover:bg-accent"
        >
          Fale conosco
        </a>
      </div>
    </header>
  );
}
