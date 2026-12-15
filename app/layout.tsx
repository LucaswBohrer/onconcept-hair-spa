import type { Metadata } from "next";
import { Caveat, Cormorant_Garamond, Figtree } from "next/font/google";
import Watermark from "@/components/Watermark";
import "./globals.css";

// Fontes variáveis SEM lista de weights: declarar weights quebra o build
// do Turbopack na Vercel (lição Arpejo).
const cormorant = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-cormorant" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "OnConcept Hair & Spa — Noivas & Debutantes em Campo Bom/RS",
  description:
    "OnConcept Hair & Spa, em Campo Bom/RS: referência em noivas e debutantes, pioneiros no Summer Blond. Cabelo, maquiagem, unhas e spa. Agende o seu momento pelo direct.",
  authors: [{ name: "Lucas Bohrer" }],
  creator: "Lucas Bohrer",
  other: {
    copyright: "© 2026 Lucas Bohrer — esboço conceito, uso comercial somente mediante contrato",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${figtree.variable} ${caveat.variable}`}>
      <body>
        {children}
        <Watermark />
      </body>
    </html>
  );
}
