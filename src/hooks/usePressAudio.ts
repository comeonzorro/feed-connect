import { useCallback, useEffect, useRef, useState } from "react";

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function usePressAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  const sync = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    const d = el.duration;
    const t = el.currentTime;
    setCurrent(t);
    if (Number.isFinite(d) && d > 0) {
      setDuration(d);
      setProgress((t / d) * 100);
    }
  }, []);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);

    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("ended", onEnded);
    el.addEventListener("loadedmetadata", sync);
    el.addEventListener("timeupdate", sync);

    return () => {
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("ended", onEnded);
      el.removeEventListener("loadedmetadata", sync);
      el.removeEventListener("timeupdate", sync);
    };
  }, [sync]);

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  const seek = (pct: number) => {
    const el = audioRef.current;
    if (!el || !Number.isFinite(el.duration)) return;
    el.currentTime = (pct / 100) * el.duration;
    sync();
  };

  return {
    audioRef,
    playing,
    toggle,
    seek,
    progress,
    currentLabel: formatTime(current),
    durationLabel: formatTime(duration),
  };
}