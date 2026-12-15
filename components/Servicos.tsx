"use client";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { SERVICOS } from "@/data/site";
import Reveal from "./Reveal";

export default function Servicos({
  selecionado,
  aoSelecionar,
}: {
  selecionado: string | null;
  aoSelecionar: (id: string) => void;
}) {
  return (
    <section id="servicos" className="papel bg-porcelana">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:py-32">
        <Reveal>
          <p className="font-neon text-3xl text-neon">acende o teu</p>
          <h2 className="mt-2 font-display text-5xl font-medium leading-tight sm:text-6xl">
            Serviços que <span className="italic text-taupe">acendem</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-cinza">
            Toca num letreiro pra ver o que é — e ele já entra no teu pedido de agendamento.
          </p>
        </Reveal>

        <div className="mt-14 overflow-hidden rounded-[2rem] bg-carvao shadow-[0_30px_70px_rgba(56,49,45,0.35)]">
          {SERVICOS.map((servico, i) => {
            const aberto = selecionado === servico.id;
            return (
              <div key={servico.id} className={i > 0 ? "border-t border-white/10" : ""}>
                <button
                  onClick={() => aoSelecionar(servico.id)}
                  aria-expanded={aberto}
                  className="group flex w-full items-center justify-between gap-4 px-6 py-6 text-left sm:px-10"
                >
                  <span
                    className={`font-display text-3xl font-medium transition-all duration-500 sm:text-4xl ${
                      aberto
                        ? "neon-texto"
                        : "text-porcelana/45 group-hover:text-porcelana/85"
                    }`}
                  >
                    {servico.nome}
                  </span>
                  <motion.span
                    animate={{ rotate: aberto ? 45 : 0 }}
                    className={aberto ? "text-neon-suave" : "text-porcelana/40"}
                  >
                    <Plus size={26} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {aberto && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-4 px-6 pb-8 sm:grid-cols-[1fr_auto] sm:items-end sm:px-10">
                        <div>
                          <p className="max-w-2xl leading-relaxed text-porcelana/85">
                            {servico.detalhe}
                          </p>
                          <p className="mt-3 text-sm uppercase tracking-[0.2em] text-taupe-suave">
                            com {servico.quem}
                          </p>
                        </div>
                        <a
                          href="#agendar"
                          className="inline-flex justify-center rounded-full bg-neon px-6 py-3 font-semibold text-white shadow-[0_0_20px_rgba(246,94,140,0.55)] transition hover:brightness-110"
                        >
                          Quero esse momento
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
