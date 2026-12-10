export function Footer() {
  return (
    <footer>
      <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pt-12 pb-11">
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
        <nav aria-label="Rodapé" className="flex text-[13px]">
          <a href="#topo" className="to-top">
            Voltar ao topo <span aria-hidden>↑</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
