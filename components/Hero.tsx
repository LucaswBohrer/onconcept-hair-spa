"use client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, MapPin, Sparkles } from "lucide-react";
import { LOGO } from "@/data/logo";

const PALAVRAS = ["Viva", "uma", "experiência", "inesquecível"];

export default function Hero() {
  const reduzido = useReducedMotion();
  return (
    <section id="inicio" className="relative overflow-hidden bg-carvao text-porcelana">
      {/* halo do neon na parede */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-neon/25 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-52 bottom-0 h-[26rem] w-[26rem] rounded-full bg-terracota/20 blur-[120px]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-36 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:pb-32 lg:pt-44">
        <div>
          <motion.p
            initial={reduzido ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.15 }}
            className="neon-texto neon-pisca font-neon text-4xl leading-none sm:text-5xl"
          >
            beauty is an attitude
          </motion.p>
          <h1 className="mt-6 font-display text-6xl font-medium leading-[1.02] sm:text-7xl lg:text-8xl">
            {PALAVRAS.map((palavra, i) => (
              <motion.span
                key={palavra}
                className={`mr-4 inline-block ${palavra === "inesquecível" ? "italic text-neon-suave" : ""}`}
                initial={reduzido ? false : { opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 + i * 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                {palavra}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={reduzido ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-porcelana/80"
          >
            Referência em <strong className="text-porcelana">noivas &amp; debutantes</strong> e
            pioneiros no <strong className="text-porcelana">Summer Blond</strong> — cabelo,
            maquiagem, unhas e spa num espaço feito pra tu te reconheceres ao olhar no espelho.
          </motion.p>
          <motion.div
            initial={reduzido ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#agendar"
              className="rounded-full bg-neon px-7 py-3.5 font-semibold text-white shadow-[0_0_26px_rgba(246,94,140,0.6)] transition hover:brightness-110"
            >
              Agende o seu momento
            </a>
            <a
              href="#ocasioes"
              className="rounded-full border border-porcelana/30 px-7 py-3.5 font-medium text-porcelana transition hover:border-neon-suave hover:text-neon-suave"
            >
              Noivas &amp; 15 anos
            </a>
          </motion.div>
          <motion.div
            initial={reduzido ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-taupe-suave"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-neon-suave" /> Centro · Campo Bom/RS
            </span>
            <span className="inline-flex items-center gap-2">
              <Sparkles size={16} className="text-neon-suave" /> 6 mil seguidoras acompanhando a On
            </span>
          </motion.div>
        </div>

        <motion.figure
          initial={reduzido ? false : { opacity: 0, rotate: 6, y: 30 }}
          animate={{ opacity: 1, rotate: 3, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduzido ? undefined : { rotate: 0, scale: 1.02 }}
          className="mx-auto w-full max-w-sm rounded-[2rem] bg-porcelana p-4 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        >
          {/* logo real da casa */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="OnConcept hair & spa" className="w-full rounded-[1.4rem]" />
          <figcaption className="px-2 pb-2 pt-4 text-center font-neon text-3xl text-taupe">
            a On te espera 🤍
          </figcaption>
        </motion.figure>
      </div>
      <div className="relative flex justify-center pb-10 text-taupe-suave">
        <motion.span
          animate={reduzido ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={22} />
        </motion.span>
      </div>
    </section>
  );
}
