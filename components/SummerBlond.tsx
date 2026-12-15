"use client";
import { motion, useReducedMotion } from "motion/react";
import { Sun } from "lucide-react";
import { EQUIPE } from "@/data/site";
import Reveal from "./Reveal";

export function SummerBlond({ aoEscolher }: { aoEscolher: () => void }) {
  const reduzido = useReducedMotion();
  return (
    <section id="summer-blond" className="relative overflow-hidden bg-carvao-2 text-porcelana">
      <motion.div
        aria-hidden
        initial={reduzido ? false : { scale: 0.7, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -right-32 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#f2b879_0%,#cf7c4f_45%,transparent_72%)] opacity-80 blur-[10px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-24 lg:py-32">
        <Reveal>
          <p className="inline-flex items-center gap-2 font-neon text-3xl text-sol">
            <Sun size={26} /> a assinatura da casa
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-6xl font-medium leading-[1.02] sm:text-7xl">
            Pioneiros no <span className="italic text-sol">Summer Blond</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-porcelana/80">
            O loiro que virou nome próprio na On: luminosidade de verão com saúde do fio e
            manutenção que cabe na vida real. Porque o cabelo dos sonhos não é sorte — é técnica,
            cuidado e o momento certo.
          </p>
          <a
            href="#agendar"
            onClick={aoEscolher}
            className="mt-9 inline-flex rounded-full bg-terracota px-7 py-3.5 font-semibold text-white shadow-[0_0_24px_rgba(207,124,79,0.55)] transition hover:brightness-110"
          >
            Quero meu Summer Blond
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Equipe() {
  return (
    <section id="equipe" className="papel bg-porcelana">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:py-32">
        <Reveal>
          <p className="font-neon text-3xl text-neon">quem cuida de ti</p>
          <h2 className="mt-2 font-display text-5xl font-medium leading-tight sm:text-6xl">
            A equipe da <span className="italic text-taupe">On</span>
          </h2>
        </Reveal>
        <div className="mt-12 divide-y divide-linha border-y border-linha">
          {EQUIPE.map((pessoa, i) => (
            <Reveal key={pessoa.nome} delay={i * 0.06}>
              <div className="group flex flex-wrap items-baseline gap-x-6 gap-y-1 py-6 transition hover:bg-white/50 sm:px-4">
                <span className="font-neon text-2xl text-neon">0{i + 1}</span>
                <h3 className="font-display text-3xl font-medium transition group-hover:text-neon sm:text-4xl">
                  {pessoa.nome}
                </h3>
                <p className="text-cinza">{pessoa.papel}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-2xl text-cinza">
            Equipe de preto, espaço claro, espelhos acesos e o neon na parede lembrando todo dia:
            beleza é atitude — e cuidado é o caminho.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
