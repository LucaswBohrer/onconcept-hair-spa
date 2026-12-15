"use client";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { DIRECT } from "@/data/site";

const LINKS = [
  ["Serviços", "#servicos"],
  ["Noivas & 15 anos", "#ocasioes"],
  ["Summer Blond", "#summer-blond"],
  ["Equipe", "#equipe"],
  ["Perguntas", "#perguntas"],
] as const;

export default function Header() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-carvao/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="font-display text-2xl tracking-wide text-porcelana">
          On<span className="italic text-neon-suave">Concept</span>
          <span className="ml-2 hidden text-xs font-sans uppercase tracking-[0.3em] text-taupe-suave sm:inline">
            hair &amp; spa
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-porcelana/85 lg:flex">
          {LINKS.map(([rotulo, href]) => (
            <a key={href} href={href} className="transition hover:text-neon-suave">
              {rotulo}
            </a>
          ))}
          <a
            href="#agendar"
            className="rounded-full bg-neon px-5 py-2 font-semibold text-white shadow-[0_0_18px_rgba(246,94,140,0.55)] transition hover:brightness-110"
          >
            Agende o seu momento
          </a>
        </nav>
        <button
          onClick={() => setAberto((v) => !v)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          className="text-porcelana lg:hidden"
        >
          {aberto ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      <AnimatePresence>
        {aberto && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-carvao lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6 pt-2">
              {LINKS.map(([rotulo, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setAberto(false)}
                  className="border-b border-white/10 py-3 font-display text-2xl text-porcelana"
                >
                  {rotulo}
                </a>
              ))}
              <a
                href="#agendar"
                onClick={() => setAberto(false)}
                className="mt-4 rounded-full bg-neon px-5 py-3 text-center font-semibold text-white"
              >
                Agende o seu momento
              </a>
              <a href={DIRECT} target="_blank" rel="noreferrer" className="py-2 text-center text-sm text-taupe-suave">
                ou chama direto no direct
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
