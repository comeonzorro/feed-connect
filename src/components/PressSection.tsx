import PressAudioCard from "@/components/PressAudioCard";
import { europe1Interview } from "@/data/press";
import { Button } from "@/components/ui/button";

const PressSection = () => {
  return (
    <section id="presse" className="py-20 bg-background border-t border-border/50">
      <div className="container mx-auto px-4 max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
          Presse
        </p>
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">FeedMe à la radio</h2>

        <PressAudioCard
          coverSrc={europe1Interview.coverSrc}
          coverAlt="Europe 1 — Europe Matin, interview Léo Le Coguic"
          outlet="Europe 1 · Europe Matin"
          title={
            <>
              Avec Yves Puget — 1<sup>er</sup> décembre 2026
            </>
          }
          meta="Extrait sur FeedMe et l'initiative citoyenne (18:43 → 25:11)."
          audioSrc={europe1Interview.audioSrc}
          links={[
            { href: europe1Interview.episodeUrl, label: "Épisode complet ↗" },
            { href: "/presse", label: "Toute la presse ↗" },
          ]}
        />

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