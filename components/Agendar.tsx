"use client";
import { motion } from "motion/react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { DIRECT, SERVICOS } from "@/data/site";
import Reveal from "./Reveal";

const OCASIOES_OPCOES = [
  { id: "noiva", rotulo: "Sou noiva 👰🏻‍♀️" },
  { id: "debutante", rotulo: "Meus 15 anos ✨" },
  { id: "rotina", rotulo: "Meu momento de rotina 🤍" },
];
const PERIODOS = ["Manhã", "Tarde", "Fim de tarde", "Sábado"];

function Chip({
  ativo,
  onClick,
  children,
}: {
  ativo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      aria-pressed={ativo}
      className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
        ativo
          ? "border-neon bg-neon text-white shadow-[0_0_16px_rgba(246,94,140,0.55)]"
          : "border-linha bg-white/70 text-tinta hover:border-neon hover:text-neon"
      }`}
    >
      {children}
    </motion.button>
  );
}

export default function Agendar({
  servico,
  aoServico,
  ocasiao,
  aoOcasiao,
}: {
  servico: string | null;
  aoServico: (id: string) => void;
  ocasiao: string | null;
  aoOcasiao: (id: string) => void;
}) {
  const [periodo, setPeriodo] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [copiado, setCopiado] = useState(false);

  const servicoNome = SERVICOS.find((s) => s.id === servico)?.nome;
  const ocasiaoNome = OCASIOES_OPCOES.find((o) => o.id === ocasiao)?.rotulo;
  const completo = Boolean(servicoNome && ocasiaoNome && periodo);

  const mensagem = useMemo(() => {
    const linhas = [
      `Olá, OnConcept! ${nome.trim() ? `Sou a ${nome.trim()}. ` : ""}Quero agendar meu momento 🤍`,
      ocasiaoNome ? `Ocasião: ${ocasiaoNome.replace(/ [^a-zA-ZÀ-ÿ]+$/u, "")}` : null,
      servicoNome ? `Serviço: ${servicoNome}` : null,
      periodo ? `Melhor período: ${periodo.toLowerCase()}` : null,
      "Quais horários vocês têm?",
    ].filter(Boolean);
    return linhas.join("\n");
  }, [nome, ocasiaoNome, servicoNome, periodo]);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensagem);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <section id="agendar" className="bg-porcelana-2">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:py-32">
        <Reveal>
          <p className="font-neon text-3xl text-neon">agende o seu momento</p>
          <h2 className="mt-2 max-w-3xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            Monta teu pedido, <span className="italic text-taupe">a On acende o resto</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-cinza">
            Escolhe a ocasião, o serviço e o período. A mensagem vai pronta pro direct — é o canal
            que a casa divulga.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="rounded-[2rem] bg-porcelana p-7 shadow-sm sm:p-9">
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-taupe">
                1 · Qual é a ocasião?
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {OCASIOES_OPCOES.map((o) => (
                  <Chip key={o.id} ativo={ocasiao === o.id} onClick={() => aoOcasiao(o.id)}>
                    {o.rotulo}
                  </Chip>
                ))}
              </div>

              <h3 className="mt-9 text-sm font-semibold uppercase tracking-[0.22em] text-taupe">
                2 · Qual serviço?
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {SERVICOS.map((s) => (
                  <Chip key={s.id} ativo={servico === s.id} onClick={() => aoServico(s.id)}>
                    {s.nome}
                  </Chip>
                ))}
              </div>

              <h3 className="mt-9 text-sm font-semibold uppercase tracking-[0.22em] text-taupe">
                3 · Melhor período?
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {PERIODOS.map((p) => (
                  <Chip key={p} ativo={periodo === p} onClick={() => setPeriodo(p)}>
                    {p}
                  </Chip>
                ))}
              </div>

              <h3 className="mt-9 text-sm font-semibold uppercase tracking-[0.22em] text-taupe">
                4 · Teu nome <span className="normal-case tracking-normal">(opcional)</span>
              </h3>
              <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Como a On pode te chamar?"
                className="mt-4 w-full rounded-2xl border border-linha bg-white/80 px-5 py-3.5 outline-none transition placeholder:text-cinza/70 focus:border-neon"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex h-full flex-col rounded-[2rem] bg-carvao p-7 text-porcelana shadow-[0_30px_70px_rgba(56,49,45,0.35)] sm:p-9">
              <p className="neon-texto font-neon text-3xl">tua mensagem</p>
              <pre className="mt-5 flex-1 whitespace-pre-wrap rounded-3xl bg-white/5 p-5 font-sans text-[15px] leading-relaxed text-porcelana/90">
                {mensagem}
              </pre>
              <div className="mt-6 grid gap-3">
                <button
                  onClick={copiar}
                  disabled={!completo}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-porcelana/30 px-6 py-3.5 font-semibold transition enabled:hover:border-neon-suave enabled:hover:text-neon-suave disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {copiado ? <Check size={18} /> : <Copy size={18} />}
                  {copiado ? "Copiada!" : "Copiar mensagem"}
                </button>
                <a
                  href={completo ? DIRECT : undefined}
                  target="_blank"
                  rel="noreferrer"
                  aria-disabled={!completo}
                  className={`inline-flex items-center justify-center gap-2 rounded-full bg-neon px-6 py-3.5 font-semibold text-white transition ${
                    completo
                      ? "shadow-[0_0_24px_rgba(246,94,140,0.6)] hover:brightness-110"
                      : "pointer-events-none opacity-40"
                  }`}
                >
                  <MessageCircle size={18} /> Abrir o direct da On
                </a>
                <p className="text-center text-sm text-taupe-suave">
                  {completo
                    ? "Copia, abre o direct e cola — pronto."
                    : "Completa os três passos pra liberar."}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
