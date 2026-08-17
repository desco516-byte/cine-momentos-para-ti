import { useEffect, useState } from "react";
import { CinematicVeil, ContinueIndicator, PhraseSequence } from "./Atoms";
import { BACKGROUNDS } from "@/experience/media";

/* ── 09 · ANILLO ─────────────────────────────────────────── */
export function Anillo({ onContinue }: { onContinue: () => void }) {
  const [done, setDone] = useState(false);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <img
        src={BACKGROUNDS.anillo}
        alt=""
        aria-hidden
        className="drift absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <CinematicVeil strength={0.95} />
      {!done ? (
        <PhraseSequence
          lines={[
            "Hay una pregunta que no quiero escribirte.",
            "Quiero preguntártela mirándote a los ojos.",
          ]}
          hold={5200}
          onDone={() => setDone(true)}
        />
      ) : (
        <ContinueIndicator onContinue={onContinue} delay={4000} />
      )}
    </div>
  );
}

/* ── 10 · DESPUÉS DEL SÍ ─────────────────────────────────── */
export function Novia({ onContinue }: { onContinue: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const times = [3200, 5200, 5200];
    if (phase >= times.length) return;
    const t = setTimeout(() => setPhase((p) => p + 1), times[phase]);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <img
        src={BACKGROUNDS.novia}
        alt=""
        aria-hidden
        className="drift absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <CinematicVeil strength={0.7} />

      <div className="absolute inset-0 z-20 flex items-center justify-center px-8">
        {phase === 0 && (
          <p className="fade-slow font-display text-center text-[2.2rem] font-light italic text-foreground">
            Entonces…
          </p>
        )}
        {phase === 1 && (
          <p className="fade-slow text-center text-[2.4rem] font-extralight uppercase leading-tight tracking-[0.32em] text-foreground sm:text-[3.2rem]">
            Mi novia
          </p>
        )}
        {phase >= 2 && (
          <p className="fade-slow font-display text-balance text-center text-[2rem] font-light italic leading-snug text-foreground sm:text-[2.5rem]">
            Y esto solo acaba de empezar.
          </p>
        )}
      </div>

      {phase >= 3 && <ContinueIndicator onContinue={onContinue} delay={1500} />}
    </div>
  );
}

/* ── FINAL ───────────────────────────────────────────────── */
export function Final({ onFadeOutMusic }: { onFadeOutMusic: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const times = [5200, 5200, 3200, 4600];
    if (phase >= times.length) return;
    const t = setTimeout(() => setPhase((p) => p + 1), times[phase]);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase === 2) onFadeOutMusic();
  }, [phase, onFadeOutMusic]);

  const dark = phase >= 2;

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <img
        src={BACKGROUNDS.final}
        alt=""
        aria-hidden
        className="drift absolute inset-0 h-full w-full object-cover"
        style={{
          opacity: dark ? 0 : 0.85,
          transition: "opacity 4500ms cubic-bezier(0.4,0,0.2,1)",
        }}
      />
      <CinematicVeil strength={0.65} />

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-8 px-9">
        {phase === 0 && (
          <p className="fade-slow font-display text-balance text-center text-[2rem] font-light italic leading-snug text-foreground sm:text-[2.5rem]">
            Gracias por formar parte de mi vida.
          </p>
        )}
        {phase === 1 && (
          <p className="fade-slow font-display text-balance text-center text-[2rem] font-light italic leading-snug text-foreground sm:text-[2.5rem]">
            Ahora empieza nuestra historia de verdad.
          </p>
        )}
        {phase >= 3 && (
          <>
            <p className="fade-slow text-center text-[1.05rem] font-extralight uppercase tracking-[0.55em] text-foreground/85">
              Continuará…
            </p>
            {phase >= 4 && (
              <svg
                className="fade-slow"
                width="14"
                height="13"
                viewBox="0 0 14 13"
                fill="none"
                aria-hidden
              >
                <path
                  d="M7 12S1 8.2 1 4.6A3.3 3.3 0 0 1 7 2.7 3.3 3.3 0 0 1 13 4.6C13 8.2 7 12 7 12Z"
                  stroke="var(--gold)"
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                />
              </svg>
            )}
          </>
        )}
      </div>
    </div>
  );
}
