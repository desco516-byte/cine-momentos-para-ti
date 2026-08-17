import { useEffect, useState } from "react";
import { CinematicVeil } from "./Atoms";
import { BACKGROUNDS } from "@/experience/media";

export function Intro({ onStart }: { onStart: () => void }) {
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLoading(false), 2600);
    const t2 = setTimeout(() => setReady(true), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <img
        src={BACKGROUNDS.intro}
        alt=""
        aria-hidden
        className="drift absolute inset-0 h-full w-full object-cover"
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 2600ms cubic-bezier(0.22,1,0.36,1)",
        }}
      />
      <CinematicVeil strength={0.7} />

      {/* Carga mínima */}
      <div
        className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-black"
        style={{
          opacity: loading ? 1 : 0,
          transition: "opacity 1800ms ease",
        }}
      >
        <span className="h-px w-24 origin-left bg-line-soft">
          <span
            className="block h-px bg-gold"
            style={{
              width: loading ? "100%" : "100%",
              animation: "fade-slow 2400ms ease both",
            }}
          />
        </span>
      </div>

      <button
        type="button"
        onClick={() => {
          if (!ready || leaving) return;
          setLeaving(true);
          onStart();
        }}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-8 px-10"
        style={{
          opacity: ready && !leaving ? 1 : 0,
          transition: "opacity 2200ms cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <span className="text-[2.1rem] font-extralight uppercase tracking-[0.42em] text-foreground sm:text-[2.6rem]">
          Para ti.
        </span>
        <span className="h-px w-14 bg-line-soft" />
        <span className="breathe text-[0.68rem] font-light uppercase tracking-[0.4em] text-foreground/55">
          Toca para comenzar.
        </span>
      </button>
    </div>
  );
}
