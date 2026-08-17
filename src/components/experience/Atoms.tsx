import { useEffect, useState } from "react";

/** Capa de oscurecimiento cinematográfico + viñeta + grano */
export function CinematicVeil({ strength = 0.55 }: { strength?: number }) {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,${strength * 0.9}) 0%, rgba(0,0,0,${
            strength * 0.35
          }) 40%, rgba(0,0,0,${strength * 1.15}) 100%)`,
        }}
      />
      <div className="vignette pointer-events-none absolute inset-0" />
      <div className="grain pointer-events-none absolute inset-0" />
    </>
  );
}

/** Indicador de continuación minimalista — sin botones grandes */
export function ContinueIndicator({
  onContinue,
  label = "toca para continuar",
  delay = 900,
  full = true,
}: {
  onContinue: () => void;
  label?: string;
  delay?: number;
  full?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <button
      type="button"
      onClick={onContinue}
      aria-label={label}
      className={`absolute inset-x-0 z-30 flex cursor-pointer flex-col items-center justify-end pb-[max(3.5rem,env(safe-area-inset-bottom))] ${
        full ? "inset-y-0" : "bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent pt-24"
      }`}
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 1400ms cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      <span className="mb-4 h-10 w-px bg-line-soft" />
      <span className="breathe block h-1.5 w-1.5 rounded-full bg-foreground/70" />
      <span className="mt-5 text-[0.62rem] font-light uppercase tracking-[0.42em] text-foreground/45">
        {label}
      </span>
    </button>
  );
}

/** Frases emocionales encadenadas, una a una */
export function PhraseSequence({
  lines,
  onDone,
  hold = 3400,
  className = "",
}: {
  lines: string[];
  onDone?: () => void;
  hold?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setShown(false);
    const inT = setTimeout(() => setShown(true), 220);
    const last = index === lines.length - 1;
    const outT = setTimeout(() => {
      if (last) {
        onDone?.();
      } else {
        setShown(false);
        setTimeout(() => setIndex((i) => i + 1), 1300);
      }
    }, hold);
    return () => {
      clearTimeout(inT);
      clearTimeout(outT);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-8">
      <p
        className={`font-display text-balance text-center text-[2rem] font-light italic leading-[1.32] tracking-[0.005em] text-foreground drop-shadow-[0_2px_24px_rgba(0,0,0,0.85)] sm:text-[2.6rem] ${className}`}
        style={{
          opacity: shown ? 1 : 0,
          filter: shown ? "blur(0px)" : "blur(6px)",
          transform: shown ? "translateY(0)" : "translateY(14px)",
          transition:
            "opacity 1500ms cubic-bezier(0.22,1,0.36,1), transform 1800ms cubic-bezier(0.22,1,0.36,1), filter 1500ms ease",
        }}
      >
        {lines[index]}
      </p>
    </div>
  );
}

/** Cartela de capítulo, estilo secuencia de títulos */
export function ChapterTitle({ index, name }: { index: string; name: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 bg-black/45 px-10 backdrop-blur-[2px]">
      <span className="fade-slow text-[0.6rem] font-light uppercase tracking-[0.6em] text-foreground/45">
        Capítulo {index}
      </span>
      <span className="fade-slow text-center text-[0.95rem] font-light uppercase tracking-[0.52em] text-foreground/90">
        {name}
      </span>
      <span className="fade-slow h-px w-16 bg-line-soft" />
    </div>
  );
}
