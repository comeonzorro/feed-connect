import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import PressAudioCard from "@/components/PressAudioCard";
import {
  europe1Initiatives,
  europe1Interview,
  pressIntro,
  pressPodcastCards,
  pressRelays,
  pressWritten,
  type PressArticle,
} from "@/data/press";
import { useAppStoreBanner } from "@/context/AppStoreBannerContext";
import { usePageMeta } from "@/lib/page-meta";
import { cn } from "@/lib/utils";

const PressArticleCard = ({ article }: { article: PressArticle }) => (
  <a
    href={article.href}
    target="_blank"
    rel="noopener noreferrer"
    className="block p-6 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-soft transition-all"
  >
    <div className="flex justify-between gap-3 mb-3 text-xs uppercase tracking-widest text-muted-foreground">
      <span>{article.outlet}</span>
      <span>{article.type}</span>
    </div>
    <p className="font-semibold text-foreground mb-2 leading-snug">{article.title}</p>
    <p className="text-sm text-muted-foreground mb-4">{article.excerpt}</p>
    <span className="text-sm text-primary font-medium">Lire ↗</span>
  </a>
);

const Press = () => {
  usePageMeta({
    title: "Presse — FeedMe",
    description:
      "Revue de presse FeedMe : France 3, France Info, Europe 1, NRJ, RCF, bel RTL, Le Média Positif et plus.",
    path: "/presse",
  });

  const { headerOffsetClass, mainPaddingClass } = useAppStoreBanner();

  return (
    <div className="min-h-screen bg-background">
      <header
        className={cn(
          "fixed left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50 transition-[top] duration-300",
          headerOffsetClass
        )}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Accueil</span>
          </a>
          <a href="/presse" className="text-sm font-medium text-primary">
            Presse
          </a>
        </div>
      </header>

      <main className={cn("container mx-auto px-4 pb-8 max-w-4xl", mainPaddingClass)}>
        <header className="mb-12 pt-4">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
            Revue de presse
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">FeedMe dans les médias</h1>
          <p className="text-muted-foreground leading-relaxed max-w-2xl">{pressIntro}</p>
        </header>

        <section className="mb-14">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4 pb-3 border-b border-border">
            Télévision — France 3 Bretagne
          </p>
          <div className="aspect-video rounded-2xl overflow-hidden border border-border bg-black mb-3">
            <iframe
              src="https://www.youtube-nocookie.com/embed/p6-Rf2Z_VIY"
              title="France 3 Bretagne — FeedMe et le repas suspendu"
              className="w-full h-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="text-xs text-muted-foreground">
            France 3 Bretagne — « FeedMe et le repas suspendu, deux initiatives solidaires à Saint-Malo. »
          </p>
        </section>

        <section className="mb-14">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4 pb-3 border-b border-border">
            Presse écrite &amp; web
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {pressWritten.map((article) => (
              <PressArticleCard key={article.href} article={article} />
            ))}
          </div>
        </section>

        <section className="mb-14">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4 pb-3 border-b border-border">
            Radio &amp; podcasts
          </p>

          <div className="grid lg:grid-cols-2 gap-6 mb-2">
            <div>
              <PressAudioCard
                coverSrc={europe1Interview.coverSrc}
                coverAlt="Europe 1 — Europe Matin, interview Léo Le Coguic"
                outlet="Europe 1 · Europe Matin"
                title={
                  <>
                    Avec Yves Puget — 1<sup>er</sup> décembre 2026
                  </>
                }
                meta="Extrait 7 min 28 · invité 5h-7h (18:43 → 25:11)."
                audioSrc={europe1Interview.audioSrc}
                links={[
                  {
                    href: europe1Interview.episodeUrl,
                    label: "Europe Matin — épisode complet ↗",
                  },
                  {
                    href: europe1Interview.audioSrc,
                    label: "Télécharger MP3 (découpe locale)",
                    download: true,
                  },
                ]}
              />
              <p className="text-xs text-muted-foreground mt-2">Découpe locale alignée sur le replay Europe Matin.</p>
            </div>
            <div>
              <PressAudioCard
                coverSrc={europe1Initiatives.coverSrc}
                coverAlt="Europe 1 — Initiatives en France, épisode FeedMe"
                outlet="Europe 1 · Initiatives en France"
                title="FeedMe — repas non consommés aux personnes dans le besoin"
                meta="Extrait officiel 6 min 03 · 1er décembre 2026."
                audioSrc={europe1Initiatives.audioSrc}
                links={[
                  {
                    href: europe1Initiatives.pageUrl,
                    label: "Fiche Europe 1 ↗",
                  },
                  {
                    href: europe1Initiatives.audioSrc,
                    label: "Télécharger MP3",
                    download: true,
                  },
                ]}
              />
              <p className="text-xs text-muted-foreground mt-2">
                Extrait monté par la rédaction — flux Audiomeans Initiatives en France.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="rounded-2xl border border-border overflow-hidden bg-card">
              <iframe
                src="https://www.rcf.fr/actualite/la-bonne-info/embed?episodeId=675176"
                title="RCF — La Bonne Info"
                className="w-full min-h-[170px]"
                loading="lazy"
              />
              <p className="text-xs text-muted-foreground p-3 border-t border-border">RCF — « La Bonne Info »</p>
            </div>
            <div className="rounded-2xl border border-border overflow-hidden bg-card">
              <iframe
                src="https://widget.spreaker.com/player?episode_id=70996745&theme=dark&playlist=false"
                title="bel RTL — Ça fait du bien"
                className="w-full min-h-[170px]"
                loading="lazy"
              />
              <p className="text-xs text-muted-foreground p-3 border-t border-border">
                bel RTL — « Ça fait du bien ! » (Belgique)
              </p>
            </div>
            <div className="rounded-2xl border border-border overflow-hidden bg-card md:col-span-2">
              <iframe
                src="https://open.spotify.com/embed/show/2H4KzA732QSQn0TRACV9vJ"
                title="NRJ — Les Bonnes Nouvelles"
                className="w-full min-h-[232px]"
                loading="lazy"
                allow="encrypted-media"
              />
              <p className="text-xs text-muted-foreground p-3 border-t border-border">
                NRJ — « Les Bonnes Nouvelles » (épisode du 19 mars 2026)
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {pressPodcastCards.map((article) => (
              <PressArticleCard key={article.href} article={article} />
            ))}
          </div>
        </section>

        <section className="mb-8">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4 pb-3 border-b border-border">
            Relais &amp; réseaux
          </p>
          <div className="flex flex-wrap gap-3">
            {pressRelays.map((relay) => (
              <a
                key={relay.href}
                href={relay.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm px-4 py-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                {relay.label} ↗
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Press;