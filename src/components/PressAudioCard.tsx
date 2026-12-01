import { usePressAudio } from "@/hooks/usePressAudio";
import { cn } from "@/lib/utils";

export type PressAudioLink = {
  href: string;
  label: string;
  download?: boolean;
};

type PressAudioCardProps = {
  coverSrc: string;
  coverAlt: string;
  outlet: string;
  title: React.ReactNode;
  meta: string;
  audioSrc: string;
  links: PressAudioLink[];
  className?: string;
};

const PressAudioCard = ({
  coverSrc,
  coverAlt,
  outlet,
  title,
  meta,
  audioSrc,
  links,
  className,
}: PressAudioCardProps) => {
  const { audioRef, playing, toggle, seek, progress, currentLabel, durationLabel } =
    usePressAudio();

  return (
    <article
      className={cn(
        "rounded-3xl border border-border/60 bg-card overflow-hidden shadow-soft",
        className
      )}
    >
      <div className="grid md:grid-cols-[200px_1fr]">
        <img
          src={coverSrc}
          alt={coverAlt}
          width={1400}
          height={1400}
          className="w-full h-full object-cover aspect-square md:aspect-auto md:min-h-[200px]"
          loading="lazy"
        />
        <div className="p-6 md:p-8 flex flex-col justify-center gap-3">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{outlet}</p>
          <p className="text-lg font-semibold text-foreground">{title}</p>
          <p className="text-sm text-muted-foreground">{meta}</p>

          <div className="mt-1 pt-3 border-t border-border/50">
            <audio ref={audioRef} preload="metadata" src={audioSrc} className="sr-only" />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggle}
                className="flex-shrink-0 w-11 h-11 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
                aria-label={playing ? "Pause" : "Lecture"}
                aria-pressed={playing}
              >
                {playing ? (
                  <span className="flex gap-0.5" aria-hidden="true">
                    <span className="w-0.5 h-3.5 bg-current rounded-sm" />
                    <span className="w-0.5 h-3.5 bg-current rounded-sm" />
                  </span>
                ) : (
                  <span
                    className="w-0 h-0 border-y-[7px] border-y-transparent border-l-[11px] border-l-current ml-0.5"
                    aria-hidden="true"
                  />
                )}
              </button>
              <div className="flex-1 min-w-0 flex items-center gap-2">
                <span className="text-[11px] font-medium tabular-nums text-muted-foreground w-9">
                  {currentLabel}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.1}
                  value={progress}
                  onChange={(e) => seek(Number(e.target.value))}
                  aria-label="Position dans l'extrait"
                  className="flex-1 h-1 accent-primary cursor-pointer"
                />
                <span className="text-[11px] font-medium tabular-nums text-muted-foreground w-9 text-right">
                  {durationLabel || "—"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            {links.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target={link.download ? undefined : "_blank"}
                rel={link.download ? undefined : "noopener noreferrer"}
                download={link.download || undefined}
                className={
                  link.download
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-primary hover:underline"
                }
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export default PressAudioCard;