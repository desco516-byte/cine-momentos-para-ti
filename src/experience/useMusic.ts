import { useCallback, useEffect, useRef } from "react";

type FadeHandle = { raf: number | null };

function fade(el: HTMLAudioElement, to: number, ms: number, handle: FadeHandle) {
  if (handle.raf) cancelAnimationFrame(handle.raf);
  const from = el.volume;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / ms);
    const eased = t * t * (3 - 2 * t);
    el.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
    if (t < 1) handle.raf = requestAnimationFrame(step);
    else {
      handle.raf = null;
      if (to === 0) el.pause();
    }
  };
  handle.raf = requestAnimationFrame(step);
}

/**
 * Reproductor de música: sin loop, sin reinicios, con fundidos suaves.
 */
export function useMusic() {
  const players = useRef<Map<string, HTMLAudioElement>>(new Map());
  const handles = useRef<Map<string, FadeHandle>>(new Map());

  const get = useCallback((src: string) => {
    let el = players.current.get(src);
    if (!el) {
      el = new Audio(src);
      el.loop = false;
      el.preload = "auto";
      el.volume = 0;
      players.current.set(src, el);
      handles.current.set(src, { raf: null });
    }
    return el;
  }, []);

  /** Inicia una pista una sola vez. Si ya suena, no la reinicia. */
  const play = useCallback(
    (src: string, volume = 0.7, fadeMs = 2600) => {
      const el = get(src);
      const handle = handles.current.get(src)!;
      if (el.paused) {
        void el.play().catch(() => {});
      }
      fade(el, volume, fadeMs, handle);
    },
    [get],
  );

  const setVolume = useCallback(
    (src: string, volume: number, fadeMs = 1600) => {
      const el = players.current.get(src);
      if (!el) return;
      fade(el, volume, fadeMs, handles.current.get(src)!);
    },
    [],
  );

  const stop = useCallback((src: string, fadeMs = 3000) => {
    const el = players.current.get(src);
    if (!el) return;
    fade(el, 0, fadeMs, handles.current.get(src)!);
  }, []);

  useEffect(() => {
    const map = players.current;
    return () => {
      map.forEach((el) => {
        el.pause();
        el.src = "";
      });
      map.clear();
    };
  }, []);

  return { play, stop, setVolume };
}
