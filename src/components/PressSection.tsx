import PressAudioCard from "@/components/PressAudioCard";
import { europe1Initiatives, europe1Interview } from "@/data/press";
import { Button } from "@/components/ui/button";

const PressSection = () => {
  return (
    <section id="presse" className="py-20 bg-background border-t border-border/50">
      <div className="container mx-auto px-4 max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
          Presse
        </p>
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">FeedMe à la radio</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <PressAudioCard
            coverSrc={europe1Interview.coverSrc}
            coverAlt="Europe 1 — Europe Matin"
            outlet="Europe 1 · Europe Matin"
            title={
              <>
                Avec Yves Puget — 1<sup>er</sup> décembre 2026
              </>
            }
            meta="Extrait 7 min 28 (découpe locale)."
            audioSrc={europe1Interview.audioSrc}
            links={[{ href: "/presse", label: "Toute la presse ↗" }]}
          />
          <PressAudioCard
            coverSrc={europe1Initiatives.coverSrc}
            coverAlt="Europe 1 — Initiatives en France"
            outlet="Europe 1 · Initiatives en France"
            title="FeedMe — extrait officiel (6 min 03)"
            meta="Montage rédaction Europe 1 · 1er décembre 2026."
            audioSrc={europe1Initiatives.audioSrc}
            links={[
              { href: europe1Initiatives.pageUrl, label: "Fiche Europe 1 ↗" },
              { href: "/presse", label: "Toute la presse ↗" },
            ]}
          />
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" asChild>
            <a href="/presse">Voir tous les articles de presse</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PressSection;