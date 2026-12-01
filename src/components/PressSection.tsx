const PressSection = () => {
  return (
    <section id="presse" className="py-20 bg-background border-t border-border/50">
      <div className="container mx-auto px-4 max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
          Presse
        </p>
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
          FeedMe à la radio
        </h2>

        <article className="rounded-3xl border border-border/60 bg-card overflow-hidden shadow-soft">
          <div className="grid md:grid-cols-[200px_1fr]">
            <img
              src="/media/europe1-2026-12-01/leo-le-coguic-europe1-interview-cover.jpg"
              alt="Europe 1 — Europe Matin, interview Léo Le Coguic"
              width={1400}
              height={1400}
              className="w-full h-full object-cover aspect-square md:aspect-auto md:min-h-[200px]"
              loading="lazy"
            />
            <div className="p-6 md:p-8 flex flex-col justify-center gap-3">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                Europe 1 · Europe Matin
              </p>
              <p className="text-lg font-semibold text-foreground">
                Avec Yves Puget — 1<sup>er</sup> décembre 2026
              </p>
              <p className="text-sm text-muted-foreground">
                Extrait sur FeedMe et l&apos;initiative citoyenne (18:43 → 25:11).
              </p>
              <audio
                className="w-full mt-1"
                controls
                preload="metadata"
                src="/media/europe1-2026-12-01/leo-le-coguic-europe1-interview.mp3"
              >
                Votre navigateur ne prend pas en charge la lecture audio.
              </audio>
              <div className="flex flex-wrap gap-4 text-sm">
                <a
                  href="https://www.europe1.fr/emissions/europe-1-bonjour-0/5h-7h-europe-matin-avec-leo-le-coguic-et-yves-puget-1248265"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Épisode complet ↗
                </a>
                <a
                  href="https://leolecoguic.fr/presse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Toute la presse — leolecoguic.fr ↗
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default PressSection;