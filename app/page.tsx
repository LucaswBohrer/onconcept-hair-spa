"use client";
import { useState } from "react";
import Agendar from "@/components/Agendar";
import { Perguntas, Rodape } from "@/components/Final";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ocasioes from "@/components/Ocasioes";
import Servicos from "@/components/Servicos";
import { Equipe, SummerBlond } from "@/components/SummerBlond";

export default function Home() {
  const [servico, setServico] = useState<string | null>("summer-blond");
  const [ocasiao, setOcasiao] = useState<string | null>(null);

  return (
    <main>
      <Header />
      <Hero />
      <Servicos selecionado={servico} aoSelecionar={setServico} />
      <Ocasioes aoEscolher={setOcasiao} />
      <SummerBlond aoEscolher={() => setServico("summer-blond")} />
      <Equipe />
      <Agendar
        servico={servico}
        aoServico={setServico}
        ocasiao={ocasiao}
        aoOcasiao={setOcasiao}
      />
      <Perguntas />
      <Rodape />
    </main>
  );
}
