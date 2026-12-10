import { Reveal } from "./Reveal";
import { SplitTitle } from "./SplitTitle";

/**
 * Abertura: a tela começa só com o "kt." no escuro. O ponto dá um clique,
 * várias ondas se espalham pela tela, o painel recolhe para a metade direita e o texto
 * entra. Os tempos do painel, do ponto e do menu estão em globals.css.
 */
export function Hero() {
  return (
    <section className="relative grid md:h-[var(--hero-h)] md:grid-cols-2">
      {/* O fundo escuro e as ondas vêm do palco em page.tsx (DarkStage). */}
      <div className="hero-panel relative flex h-[var(--panel-h)] min-w-0 items-center justify-center overflow-hidden text-papel md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-1/2">
        <div className="relative">
          <p
            role="img"
            aria-label="kt."
            className="hero-mark display relative pb-[0.08em] text-[clamp(10rem,22vw,20rem)] leading-none tracking-[-0.045em]"
          >
            kt
            <span
              data-kt-dot
              className="hero-dot ml-[0.03em] inline-block size-[0.2em] rounded-full bg-accent"
            />
          </p>
          {/* Lema só na abertura: nasce com o "kt." e some quando o painel recolhe. */}
          <p
            aria-hidden
            className="hero-tagline pointer-events-none absolute top-full left-1/2 mt-[clamp(-1.75rem,-2vw,-0.75rem)] -translate-x-1/2 whitespace-nowrap text-[clamp(1rem,2vw,1.8rem)] leading-none tracking-[-0.01em] text-papel italic"
          >
            Confiança de banco, ritmo de startup
            <span className="text-accent">.</span>
          </p>
        </div>
      </div>

      <div className="hero-card mx-4 flex min-w-0 flex-col justify-center gap-7 rounded-[2rem] bg-papel px-6 py-9 text-ink md:mx-0 md:gap-8 md:rounded-none md:bg-transparent md:pt-[calc(var(--card-top)+2.5rem)] md:pr-[clamp(1.5rem,4vw,4rem)] md:pb-[calc(var(--card-bottom)+2.5rem)] md:pl-[max(1.5rem,calc((100vw-1160px)/2))]">
        <SplitTitle
          as="h1"
          eager
          delay={2.5}
          className="display text-[clamp(2.4rem,4.9vw,4.85rem)] leading-none tracking-[-0.04em]"
          text="Nós cuidamos da sua conexão com o sistema financeiro"
          accents={["conexão"]}
        />
        <Reveal eager delay={2.85}>
          <p className="max-w-[440px] text-[clamp(1.15rem,1.6vw,1.3125rem)] leading-[1.6] text-ink-2">
            Com a KT sua operação{" "}
            <span className="rounded-md bg-accent px-2 py-0.5 font-semibold whitespace-nowrap text-papel">
              NÃO PARA
            </span>
            , você volta rapidamente a integrar com segurança crédito, Pix, TED e
            muito mais,{" "}
            <span className="rounded-md bg-accent px-2 py-0.5 font-semibold whitespace-nowrap text-papel">
              SEM ATRITO
            </span>
          </p>
        </Reveal>
        <Reveal eager delay={2.95} className="flex flex-wrap items-center gap-x-4 gap-y-4">
          <a href="#como-funciona" className="btn btn-outline text-[1.0625rem]">
            Ver como funciona
          </a>
          <a href="mailto:contato@kttech.io" className="btn btn-accent text-[1.0625rem] !text-papel">
            Começar migração
          </a>
        </Reveal>
      </div>
    </section>
  );
}
