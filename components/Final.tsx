"use client";
import { AnimatePresence, motion } from "motion/react";
import { Camera, Clock, MapPin, Plus } from "lucide-react";
import { useState } from "react";
import { DIRECT, INSTAGRAM, PERGUNTAS } from "@/data/site";
import Reveal from "./Reveal";

export function Perguntas() {
  const [aberta, setAberta] = useState<number | null>(0);
  return (
    <section id="perguntas" className="papel bg-porcelana">
      <div className="mx-auto max-w-4xl px-5 py-24 lg:py-32">
        <Reveal>
          <p className="font-neon text-3xl text-neon">antes de acender</p>
          <h2 className="mt-2 font-display text-5xl font-medium leading-tight sm:text-6xl">
            Perguntas <span className="italic text-taupe">frequentes</span>
          </h2>
        </Reveal>
        <div className="mt-12 space-y-3">
          {PERGUNTAS.map((item, i) => {
            const ativa = aberta === i;
            return (
              <Reveal key={item.p} delay={i * 0.05}>
                <div
                  className={`overflow-hidden rounded-3xl transition duration-500 ${
                    ativa ? "bg-carvao text-porcelana shadow-[0_20px_50px_rgba(56,49,45,0.3)]" : "bg-white/70"
                  }`}
                >
                  <button
                    onClick={() => setAberta(ativa ? null : i)}
                    aria-expanded={ativa}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-2xl font-medium">{item.p}</span>
                    <motion.span animate={{ rotate: ativa ? 45 : 0 }} className="text-neon">
                      <Plus size={24} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {ativa && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 leading-relaxed text-porcelana/85">{item.r}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer className="relative overflow-hidden bg-carvao text-porcelana">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-neon/20 blur-[110px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-24 text-center">
        <Reveal>
          <p className="neon-texto neon-pisca font-neon text-5xl">beauty is an attitude</p>
          <h2 className="mx-auto mt-6 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            Teu momento está <span className="italic text-neon-suave">aceso</span>
          </h2>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#agendar"
              className="rounded-full bg-neon px-7 py-3.5 font-semibold text-white shadow-[0_0_26px_rgba(246,94,140,0.6)] transition hover:brightness-110"
            >
              Agende o seu momento
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-porcelana/30 px-7 py-3.5 font-medium transition hover:border-neon-suave hover:text-neon-suave"
            >
              <Camera size={18} /> @onconcept.campobom
            </a>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-taupe-suave">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-neon-suave" />
              R. Tiradentes, 227 · Centro, Campo Bom/RS*
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={16} className="text-neon-suave" />
              Ter–sáb, 8h–18h*
            </span>
            <a href={DIRECT} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
              Direct é o canal da casa
            </a>
          </div>
          <p className="mt-4 text-xs text-taupe-suave/80">
            *Endereço e horários conforme diretórios públicos — confirma no direct ao agendar.
          </p>
        </Reveal>
        <div
          aria-hidden
          className="pointer-events-none mt-16 select-none font-display text-[19vw] font-medium leading-none text-white/[0.045] lg:text-[13rem]"
        >
          a On
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-taupe-suave">
          <span>OnConcept Hair &amp; Spa · Campo Bom/RS</span>
          <span>Esboço conceito · Lucas Bohrer</span>
        </div>
      </div>
    </footer>
  );
}
