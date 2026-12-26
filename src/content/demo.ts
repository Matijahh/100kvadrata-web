export type DemoReel = {
  /** File name in public/demo, without the extension (.mp4 and .webp cover). */
  file: string;
  title: string;
  body: string;
};

export type DemoPathContent = {
  /** Anchor the choice at the top of the page jumps to. */
  id: string;
  eyebrow: string;
  h2: string;
  lede: string;
  reels: DemoReel[];
};

export type DemoLabels = {
  play: string;
  pause: string;
  soundOn: string;
  soundOff: string;
};

export type DemoChoice = { title: string; count: string };

/** Serbian only: the text inside the reels is Serbian, so /en has no demo. */
export const demo: {
  meta: { title: string; description: string };
  eyebrow: string;
  h1: string;
  lede: string;
  choicesAria: string;
  choices: [DemoChoice, DemoChoice];
  paths: [DemoPathContent, DemoPathContent];
  labels: DemoLabels;
} = {
  meta: {
    title: "Demo - Pogledaj kako radi 100m²",
    description:
      "Pet kratkih videa: kako da nađeš stan, objaviš oglas i pošalješ ponudu u aplikaciji 100m².",
  },
  eyebrow: "Demo",
  h1: "Pogledaj kako radi.",
  lede: "Pet kratkih videa, snimljenih u aplikaciji. Izaberi svoju stranu.",
  choicesAria: "Izaberi svoju stranu",
  choices: [
    { title: "Tražiš stan", count: "2 videa" },
    { title: "Izdaješ ili prodaješ", count: "3 videa" },
  ],
  paths: [
    {
      id: "trazis-stan",
      eyebrow: "Tražiš stan",
      h2: "Od svajpa do dogovora.",
      lede: "Listaj stanove, sačuvaj one koji ti se sviđaju i dogovori razgledanje.",
      reels: [
        {
          file: "oglasi",
          title: "Svajpuj kroz stanove",
          body: "Cena, kvadratura i lokacija su odmah na ekranu. Sve ostalo je u detaljima.",
        },
        {
          file: "poruke",
          title: "Dogovori se u porukama",
          body: "Svi razgovori su na jednom mestu, od prvog pitanja do termina za razgledanje.",
        },
      ],
    },
    {
      id: "izdajes-ili-prodajes",
      eyebrow: "Izdaješ ili prodaješ",
      h2: "Nađi pravog kupca.",
      lede: "Vidi ko šta traži, objavi oglas i pošalji ponudu direktno.",
      reels: [
        {
          file: "kupci",
          title: "Vidi ko traži",
          body: "Kupci i podstanari napišu grad, budžet i kvadraturu. Ti listaš njihove potrebe.",
        },
        {
          file: "novi-oglas",
          title: "Objavi oglas u dva koraka",
          body: "Uneseš podatke, dodaš video ili fotografije i oglas je online.",
        },
        {
          file: "ponuda",
          title: "Pošalji ponudu",
          body: "Nekome treba baš tvoj stan? Ponudi mu ga i dogovori razgledanje.",
        },
      ],
    },
  ],
  labels: {
    play: "Pusti video",
    pause: "Pauziraj video",
    soundOn: "Uključi zvuk",
    soundOff: "Isključi zvuk",
  },
};
