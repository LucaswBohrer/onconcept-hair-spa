"use client";
import { Crown, Heart } from "lucide-react";
import { OCASIOES } from "@/data/site";
import Reveal from "./Reveal";

export default function Ocasioes({
  aoEscolher,
}: {
  aoEscolher: (ocasiao: string) => void;
}) {
  return (
    <section id="ocasioes" className="bg-porcelana-2">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:py-32">
        <Reveal>
          <p className="font-neon text-3xl text-neon">o grande dia</p>
          <h2 className="mt-2 max-w-3xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            Referência em <span className="italic text-taupe">noivas &amp; debutantes</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {OCASIOES.map((ocasiao, i) => (
            <Reveal key={ocasiao.id} delay={i * 0.12}>
              <article
                className={`group relative h-full overflow-hidden rounded-[2rem] p-8 shadow-sm transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(56,49,45,0.22)] sm:p-10 ${
                  i === 0 ? "bg-carvao text-porcelana" : "bg-porcelana text-tinta"
                }`}
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-[70px] transition duration-700 group-hover:scale-125 ${
                    i === 0 ? "bg-neon/35" : "bg-neon/25"
                  }`}
                />
                <div className="relative">
                  <span className={i === 0 ? "text-neon-suave" : "text-neon"}>
                    {i === 0 ? <Heart size={30} /> : <Crown size={30} />}
                  </span>
                  <h3 className="mt-5 font-display text-4xl font-medium">{ocasiao.titulo}</h3>
                  <p
                    className={`mt-3 font-display text-2xl italic leading-snug ${
                      i === 0 ? "text-neon-suave" : "text-taupe"
                    }`}
                  >
                    “{ocasiao.frase}”
                  </p>
                  <p className={`mt-4 leading-relaxed ${i === 0 ? "text-porcelana/80" : "text-cinza"}`}>
                    {ocasiao.texto}
                  </p>
                  <div
                    aria-hidden
                    className={`mt-8 flex h-36 items-center justify-center rounded-3xl border-2 border-dashed text-center text-sm ${
                      i === 0
                        ? "border-porcelana/25 text-porcelana/50"
                        : "border-taupe/40 text-cinza"
                    }`}
                  >
                    espaço reservado pra foto real
                    <br />
                    das {ocasiao.titulo.toLowerCase()} da On
                  </div>
                  <a
                    href="#agendar"
                    onClick={() => aoEscolher(ocasiao.id)}
                    className={`mt-8 inline-flex rounded-full px-6 py-3 font-semibold transition hover:brightness-110 ${
                      i === 0
                        ? "bg-neon text-white shadow-[0_0_20px_rgba(246,94,140,0.55)]"
                        : "bg-carvao text-porcelana"
                    }`}
                  >
                    Quero viver isso
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
