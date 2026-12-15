export const DIRECT = "https://ig.me/m/onconcept.campobom";
export const INSTAGRAM = "https://www.instagram.com/onconcept.campobom/";

export type Servico = {
  id: string;
  nome: string;
  detalhe: string;
  quem: string;
};

export const SERVICOS: Servico[] = [
  {
    id: "summer-blond",
    nome: "Summer Blond",
    detalhe:
      "A assinatura da casa: loiro luminoso pensado pra durar e pra manter a saúde do fio — porque loiro bonito não é só cor, é saúde.",
    quem: "equipe hair da On",
  },
  {
    id: "cor",
    nome: "Cor & mechas",
    detalhe:
      "Castanho iluminado, ruivo, mocha melt, mechas bege preservando o fundo natural. Cor desenhada pra ti, não copiada de foto.",
    quem: "William Silva e equipe",
  },
  {
    id: "corte",
    nome: "Corte",
    detalhe:
      "Camadas, franja, curtinho — e corte masculino também. Cabelo pensado pra rotina real, de baixa manutenção.",
    quem: "Camilli · William Silva",
  },
  {
    id: "cachos",
    nome: "Cachos & transição",
    detalhe:
      "Corte pra cachos definidos e com volume, e acompanhamento de quem está em transição capilar, sem pressa e sem julgamento.",
    quem: "Matheus Isperling",
  },
  {
    id: "maquiagem",
    nome: "Maquiagem",
    detalhe:
      "Produção pra reconhecer-se ao olhar no espelho — do primeiro olhar até a última foto da noite.",
    quem: "Camilli, especialista em noivas e debutantes",
  },
  {
    id: "unhas",
    nome: "Unhas",
    detalhe:
      "Nail art, esmalte magnético e Manicure Russa. O detalhe que aparece em toda foto de mão dada, buquê e brinde.",
    quem: "Bárbara Monticelli",
  },
  {
    id: "spa",
    nome: "Spa & corpo",
    detalhe:
      "Massoterapia e Jet Bronze pra chegar no grande dia descansada e com a cor certa — sem marca de sol pra disfarçar.",
    quem: "Gabriela Izaias",
  },
];

export const OCASIOES = [
  {
    id: "noiva",
    titulo: "Noivas",
    frase: "Tu precisa de alguém que cuide de ti.",
    texto:
      "Escolher quem te produz vai muito além da maquiagem: é quem acalma na ansiedade, resolve o imprevisto, ajuda com o vestido e a coroa — e transforma a produção numa experiência inesquecível, com roupão, brinde e as tuas pessoas em volta.",
  },
  {
    id: "debutante",
    titulo: "Debutantes",
    frase: "15 anos a gente só faz uma vez!",
    texto:
      "Maquiagem e penteado pensados pra combinar com o vestido e durar do primeiro olhar no espelho até a última foto da noite. Um dia especial merece ser vivido por inteiro.",
  },
] as const;

export const EQUIPE = [
  { nome: "Camilli", papel: "maquiagem e cabelo · especialista em noivas e debutantes" },
  { nome: "William Silva", papel: "cortes, cor e mechas · mais de 20 anos de tesoura" },
  { nome: "Matheus Isperling", papel: "cachos, textura e transição capilar" },
  { nome: "Bárbara Monticelli", papel: "nail design e podologia" },
  { nome: "Gabriela Izaias", papel: "terapia corporal, massoterapia e Jet Bronze" },
];

export const PERGUNTAS = [
  {
    p: "Como agendo meu momento?",
    r: "Pelo direct do Instagram ou pelo link da bio — é o canal que a casa divulga. Monta teu pedido aqui embaixo e a mensagem já vai pronta.",
  },
  {
    p: "Vocês fazem produção de noiva e debutante?",
    r: "É a referência da casa: maquiagem, cabelo e unhas com cuidado de experiência — roupão, brinde e tempo pra viver o dia, não só se arrumar pra ele.",
  },
  {
    p: "O que é o Summer Blond?",
    r: "A técnica de loiro assinatura da OnConcept, pioneira na casa: luminosidade com saúde do fio e manutenção pensada pra vida real.",
  },
  {
    p: "Atendem cachos e transição capilar?",
    r: "Sim — o Matheus é especialista em cabelos com textura e curvatura, com corte pra definição e volume.",
  },
  {
    p: "Onde fica e qual o horário?",
    r: "No Centro de Campo Bom. Endereço e horários aqui são os que constam nos diretórios — confirma no direct ao agendar, que a agenda de dezembro voa.",
  },
];
