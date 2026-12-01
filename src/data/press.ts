export type PressArticle = {
  outlet: string;
  type: string;
  title: string;
  excerpt: string;
  href: string;
};

export const pressIntro =
  "Revue de presse autour de FeedMe — l'application solidaire imaginée et lancée en 30 minutes pour faciliter le don de repas. Télévision, radio et presse écrite, en France et en Belgique.";

const europe1InitiativesFranceUrl =
  "https://www.europe1.fr/emissions/initiatives-en-france/feedme-lapplication-qui-permet-de-livrer-des-repas-non-consommes-a-des-personnes-dans-le-besoin-1248205";

export const pressWritten: PressArticle[] = [
  {
    outlet: "France Info",
    type: "France 3 Régions",
    title: "« Il crée en 30 minutes une application pour donner des repas aux sans-abri »",
    excerpt:
      "Une petite initiative citoyenne pour aider grâce à l'IA — Saint-Malo, Ille-et-Vilaine.",
    href: "https://france3-regions.franceinfo.fr/bretagne/ille-et-vilaine/saint-malo/c-est-une-petite-initiative-citoyenne-pour-aider-grace-a-l-ia-il-cree-en-30-minutes-une-application-pour-donner-des-repas-aux-sans-abri-3313488.html",
  },
  {
    outlet: "Le Pays Malouin",
    type: "Actu.fr · Portrait",
    title: "« Partagez un repas, changez une journée »",
    excerpt: "Ce Breton a créé une appli pour faciliter le don de repas — portrait de Léo Le Coguic.",
    href: "https://actu.fr/bretagne/saint-malo_35288/partagez-un-repas-changez-une-journee-ce-breton-a-cree-une-appli-pour-faciliter-le-don-de-repas_63916471.html",
  },
  {
    outlet: "Le Média Positif",
    type: "Article",
    title: "« En 30 minutes, il trouve une solution pour donner des repas aux sans-abri »",
    excerpt: "Repère éditorial des bonnes nouvelles — FeedMe / Léo Le Coguic.",
    href: "https://lemediapositif.com/en-30-minutes-il-trouve-une-solution-pour-donner-des-repas-aux-sans-abri/",
  },
  {
    outlet: "leolecoguic.fr",
    type: "Dossier · Embed TV",
    title: "Section FeedMe — reportage TV intégré",
    excerpt: "Le projet, la démarche et le reportage France 3 réunis sur le site officiel.",
    href: "https://leolecoguic.fr/",
  },
];

export const pressPodcastCards: PressArticle[] = [
  {
    outlet: "NRJ",
    type: "Podcast · Fiche",
    title: "« Les Bonnes Nouvelles » — épisode du 19 mars 2026",
    excerpt:
      "FeedMe et Léo Le Coguic en ouverture de séquence. Aussi sur Apple Podcasts & Spotify.",
    href: "https://www.nrj.fr/podcasts/les-bonnes-nouvelles-d-isabelle/bonne-nouvelle-on-a-trouve-les-meilleurs-papas-du-monde-1",
  },
  {
    outlet: "Europe 1",
    type: "Initiatives en France · 6 min 03",
    title: "FeedMe — repas non consommés aux personnes dans le besoin",
    excerpt: "Extrait monté par la rédaction (1er déc. 2026).",
    href: europe1InitiativesFranceUrl,
  },
  {
    outlet: "Europe 1",
    type: "Radio · 1er déc. 2026",
    title: "Europe Matin avec Yves Puget",
    excerpt: "Matinale 5h-7h — invité sur l'actualité et les initiatives citoyennes.",
    href: "https://www.europe1.fr/emissions/europe-1-bonjour-0/5h-7h-europe-matin-avec-leo-le-coguic-et-yves-puget-1248265",
  },
  {
    outlet: "bel RTL",
    type: "Podcast · 30 mars 2026",
    title: "« Ça fait du bien ! » — Jean-Michel Zecca",
    excerpt:
      "« Il crée en 30 minutes une app pour offrir des repas aux sans-abri — l'initiative du Français Léo Le Coguic. »",
    href: "https://en-us.spreaker.com/episode/ca-fait-du-bien-il-cree-en-30-minutes-une-app-pour-offrir-des-repas-aux-sans-abri-l-initiative-du-francais-leo-le-coguic--70996745",
  },
];

export const pressRelays: { href: string; label: string }[] = [
  { href: "https://x.com/LMPositif/status/2032079158797295911", label: "X — Le Média Positif" },
  { href: "https://www.instagram.com/le.media.positif/", label: "Instagram — Le Média Positif" },
  { href: "https://www.facebook.com/lemediapositif/", label: "Facebook — Le Média Positif" },
  {
    href: "https://podcasts.apple.com/fr/podcast/les-bonnes-nouvelles/id1642479047",
    label: "Apple Podcasts — NRJ",
  },
  { href: "https://open.spotify.com/show/2H4KzA732QSQn0TRACV9vJ", label: "Spotify — NRJ" },
  {
    href: "https://podscan.fm/podcasts/les-bonnes-nouvelles/episodes/bonne-nouvelle-on-a-trouve-les-meilleurs-papas-du-monde",
    label: "Podscan — transcript",
  },
  { href: "https://www.rcf.fr/actualite/la-bonne-info", label: "RCF — La Bonne Info" },
  { href: "https://leolecoguic.fr/presse", label: "leolecoguic.fr — presse" },
];

export const europe1Interview = {
  coverSrc: "/media/europe1-2026-12-01/europe1-bonjour-square.jpg",
  audioSrc: "/media/europe1-2026-12-01/leo-le-coguic-europe1-interview.mp3",
  episodeUrl:
    "https://www.europe1.fr/emissions/europe-1-bonjour-0/5h-7h-europe-matin-avec-leo-le-coguic-et-yves-puget-1248265",
  initiativesFranceUrl: europe1InitiativesFranceUrl,
};

export const europe1Initiatives = {
  coverSrc: "/media/europe1-2026-12-01/leo-le-coguic-europe1-interview-cover.jpg",
  audioSrc: "/media/europe1-2026-12-01/feedme-initiatives-en-france-2026-12-01.mp3",
  pageUrl: europe1InitiativesFranceUrl,
};

export const europe1PressLinks = [
  {
    href: europe1InitiativesFranceUrl,
    label: "Initiatives en France — extrait officiel (6 min 03) ↗",
  },
  {
    href: europe1Interview.episodeUrl,
    label: "Europe Matin — épisode complet ↗",
  },
] as const;