import { Reveal, Rule } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

export function About() {
  return (
    <section
      id="sobre"
      className="section shell flex flex-wrap gap-x-20 gap-y-10 pb-[clamp(5rem,11vw,9.5rem)]"
    >
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
        <Reveal>
          <p className="eyebrow">Sobre a KT</p>
        </Reveal>
        <SplitTitle className="h2" text="Software que preserva o contrato." />
      </div>
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px] text-[17px] leading-[1.7] text-ink-2">
        <Reveal>
        <p>
          A KT é uma empresa de tecnologia. O produto é software: conectores que
          preservam o contrato de API e operam a tradução para o provedor.
        </p>
        </Reveal>
        <Reveal delay={0.12}>
        <p>
          A KT não é uma instituição de pagamento. O crédito e o Pix acontecem
          no provedor de destino. O que a KT entrega é a camada que o integrador
          chama, o guia da migração e a operação dessa rota.
        </p>
        </Reveal>
        <Rule className="mt-2.5 bg-grafite" />
        <Reveal delay={0.2} className="flex flex-col gap-2.5 pt-0.5">
          <h3 className="display text-[1.375rem] text-ink">O modelo</h3>
          <p className="text-[0.97rem] leading-[1.65] text-ink-3">
            O integrador passa a chamar o conector no lugar do endereço antigo.
            A KT constrói e opera esse serviço, em crédito e em Pix, do mesmo
            jeito: o contrato na entrada, a tradução no meio, o provedor na
            saída.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
