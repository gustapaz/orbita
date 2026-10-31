export type World = {
  id: string;
  name: string;
  alias: string;
  type: string;
  color: string;
  accent: string;
  radius: number;
  orbit: number;
  year: number;
  temp: number;
  moons: number;
  description: string;
  terrain: string;
  discovery: string;
  rings?: boolean;
};
export const worlds: World[] = [
  {
    id: "brasa",
    name: "Brasa",
    alias: "O primeiro silêncio",
    type: "Rochoso",
    color: "#e77f4a",
    accent: "#ffcc93",
    radius: 0.55,
    orbit: 0.4,
    year: 88,
    temp: 310,
    moons: 0,
    description:
      "Um mundo de basalto, riscado por rios de vidro. Ao amanhecer, o horizonte parece aceso por dentro.",
    terrain: "Planícies vulcânicas · vidro negro · crateras",
    discovery:
      "A estação Aurora registrou uma pulsação luminosa nas falésias. Ninguém sabe ainda se vem do calor ou dos cristais.",
  },
  {
    id: "iris",
    name: "Íris",
    alias: "Onde a luz pousa",
    type: "Oceânico",
    color: "#3b93b2",
    accent: "#b2f3dc",
    radius: 1,
    orbit: 1,
    year: 365,
    temp: 18,
    moons: 2,
    description:
      "Oceanos turquesa envolvem ilhas de cobre. As nuvens traçam espirais lentas sobre um mar que nunca fica inteiramente escuro.",
    terrain: "Arquipélagos · mar fosforescente · nuvens altas",
    discovery:
      "No lado noturno, o mar desenha uma segunda constelação. O observatório chama o fenômeno de céu invertido.",
  },
  {
    id: "auri",
    name: "Auri",
    alias: "A arquitetura do vento",
    type: "Gasoso",
    color: "#c59751",
    accent: "#ffde9c",
    radius: 2.6,
    orbit: 2.1,
    year: 790,
    temp: -42,
    moons: 9,
    description:
      "Faixas de âmbar atravessam uma atmosfera sem chão. Um anel inclinado projeta sombras que atravessam tempestades inteiras.",
    terrain: "Nuvens de âmbar · anel mineral · vórtices",
    discovery:
      "Uma tempestade hexagonal reaparece a cada passagem do anel. Sua forma é o assunto preferido dos navegadores.",
    rings: true,
  },
  {
    id: "nimbo",
    name: "Nimbo",
    alias: "Um planeta em branco",
    type: "Gelado",
    color: "#a1bfcb",
    accent: "#d9eff5",
    radius: 0.82,
    orbit: 3.3,
    year: 1510,
    temp: -96,
    moons: 1,
    description:
      "Debaixo de uma crosta de gelo leitoso, correntes lentas carregam minerais azuis. Na superfície, quase nenhum som.",
    terrain: "Gelo profundo · fissuras azuis · neblina",
    discovery:
      "As fissuras mudam de direção sem se romper. Uma cartógrafa apelidou esse movimento de respiração do gelo.",
  },
  {
    id: "vesper",
    name: "Vésper",
    alias: "O lado violeta",
    type: "Rochoso",
    color: "#866ab1",
    accent: "#d9c1ff",
    radius: 1.22,
    orbit: 4.5,
    year: 2260,
    temp: -12,
    moons: 3,
    description:
      "Montanhas altas atravessam uma névoa violeta. À tarde, partículas suspensas tornam cada sombra levemente azul.",
    terrain: "Cordilheiras · planaltos · névoa violeta",
    discovery:
      "A maior montanha tem dois cumes quase idênticos. Entre eles, a luz da estrela fica presa por alguns minutos.",
  },
  {
    id: "cobalto",
    name: "Cobalto",
    alias: "A beleza da distância",
    type: "Gasoso",
    color: "#365fc2",
    accent: "#a4beff",
    radius: 2.1,
    orbit: 6.1,
    year: 3840,
    temp: -153,
    moons: 7,
    description:
      "Um gigante azul e suas nuvens de alta velocidade. O azul não é um oceano: é uma atmosfera tão funda que engole a luz.",
    terrain: "Atmosfera densa · correntes rápidas · auroras",
    discovery:
      "As auroras aparecem também perto do equador. No diário de bordo, parecem costuras de luz sobre tecido azul.",
  },
  {
    id: "orvalho",
    name: "Orvalho",
    alias: "Tudo leva mais tempo",
    type: "Gelado",
    color: "#83aa9c",
    accent: "#c5e6d3",
    radius: 0.7,
    orbit: 7.8,
    year: 5520,
    temp: -188,
    moons: 0,
    description:
      "Pequeno e esverdeado, coberto por cristais que capturam a luz distante. Um dia aqui parece uma longa despedida.",
    terrain: "Cristais · gelo mineral · vales rasos",
    discovery:
      "Cristais do tamanho de torres crescem alinhados com a estrela. O fenômeno ganhou o nome de jardim imóvel.",
  },
  {
    id: "lumen",
    name: "Lúmen",
    alias: "Depois do último mapa",
    type: "Gasoso",
    color: "#c48791",
    accent: "#f7cfd4",
    radius: 1.8,
    orbit: 9.4,
    year: 7290,
    temp: -216,
    moons: 4,
    description:
      "Na borda do sistema, um mundo rosa recebe um fio de luz. Seus anéis finos parecem uma anotação a lápis no espaço.",
    terrain: "Anéis finos · brumas rosadas · noite longa",
    discovery:
      "A primeira sonda chegou com a câmera desligada. O registro inicial deste mundo foi um desenho feito de memória.",
    rings: true,
  },
];
export const worldById = (id: string) => worlds.find((w) => w.id === id);
export const tours = [
  {
    name: "Seguir a luz",
    subtitle: "Do calor ao último reflexo",
    ids: ["brasa", "iris", "lumen"],
    notes: [
      "Comece perto da estrela. As cores quentes de Brasa sugerem um lugar em transformação.",
      "Afaste-se até Íris. Oceanos e nuvens dão outra forma à mesma luz.",
      "Na borda, Lúmen recebe apenas um fio de luz. Fim da viagem; início de outra pergunta.",
    ],
  },
  {
    name: "Sem pisar no chão",
    subtitle: "Três atmosferas para imaginar",
    ids: ["auri", "cobalto", "lumen"],
    notes: [
      "Auri não tem uma superfície sólida para pousar. A paisagem é feita de atmosfera.",
      "Cobalto troca o âmbar por correntes azuis. Compare o tamanho dos dois gigantes.",
      "Lúmen tem anéis, assim como Auri. Semelhanças visuais não tornam dois mundos iguais.",
    ],
  },
  {
    name: "Cartas do frio",
    subtitle: "Pequenos mundos, grandes pausas",
    ids: ["nimbo", "vesper", "orvalho"],
    notes: [
      "Nimbo guarda um oceano imaginário sob o gelo. Observe as faixas claras.",
      "Vésper cria sombras violetas entre montanhas. A paisagem aqui é uma história.",
      "Orvalho é o jardim imóvel. Registre no caderno o que você imaginou.",
    ],
  },
];
export type Journal = {
  version: 1;
  visited: string[];
  favorites: string[];
  notes: Record<string, string>;
};
export const emptyJournal = (): Journal => ({
  version: 1,
  visited: [],
  favorites: [],
  notes: {},
});
export function parseJournal(raw: string | null): Journal | null {
  try {
    if (!raw || raw.length > 20000) return null;
    const j = JSON.parse(raw);
    const valid = (a: unknown) =>
      Array.isArray(a) &&
      a.length <= 8 &&
      new Set(a).size === a.length &&
      a.every((x) => typeof x === "string" && !!worldById(x));
    if (
      j.version !== 1 ||
      !valid(j.visited) ||
      !valid(j.favorites) ||
      !j.notes ||
      typeof j.notes !== "object" ||
      Array.isArray(j.notes) ||
      Object.entries(j.notes).some(
        ([id, n]) => !worldById(id) || typeof n !== "string" || n.length > 280,
      )
    )
      return null;
    return j;
  } catch {
    return null;
  }
}
export function position(
  index: number,
  elapsed: number,
): [number, number, number] {
  const angle = index * 1.12 + elapsed / (8 + index * 5),
    distance = 4 + index * 2.1;
  return [Math.cos(angle) * distance, 0, Math.sin(angle) * distance];
}
export function journalText(j: Journal) {
  return `ÓRBITA · Caderno de mundos imaginários\n\n${worlds
    .filter((w) => j.visited.includes(w.id))
    .map(
      (w) =>
        `${w.name}${j.favorites.includes(w.id) ? " ★" : ""}\n${j.notes[w.id] || "Sem anotação."}`,
    )
    .join(
      "\n\n",
    )}\n\nUniverso ficcional. Não representa observações astronômicas.\nhttps://gustapaz.github.io/orbita/`;
}
