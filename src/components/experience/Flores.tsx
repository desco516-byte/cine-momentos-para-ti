import { useEffect, useState } from "react";
import { CinematicVeil, ContinueIndicator, PhraseSequence } from "./Atoms";
import { BACKGROUNDS } from "@/experience/media";

type Stage = "phrase" | "count" | "now" | "wait";

export function Flores({
  onContinue,
  onDuck,
  onRestore,
}: {
  onContinue: () => void;
  onDuck: () => void;
  onRestore: () => void;
}) {
  const [stage, setStage] = useState<Stage>("phrase");
  const [n, setN] = useState(5);

  useEffect(() => {
    if (stage !== "count") return;
    onDuck();
    if (n === 0) {
      const t = setTimeout(() => setStage("now"), 1400);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setN((v) => v - 1), 1200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, n]);

  useEffect(() => {
    if (stage !== "now") return;
    const t = setTimeout(() => setStage("wait"), 2600);
    return () => clearTimeout(t);
  }, [stage]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <img
        src={BACKGROUNDS.flores}
        alt=""
        aria-hidden
        className="drift absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <CinematicVeil strength={0.75} />

      {stage === "phrase" && (
        <PhraseSequence
          lines={["Ahora quiero que confíes en mí."]}
          hold={4000}
          onDone={() => setStage("count")}
        />
      )}

      {stage === "count" && n > 0 && (
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <span
            key={n}
            className="fade-slow text-[5.5rem] font-extralight tabular-nums tracking-[0.05em] text-foreground/90"
          >
            {n}
          </span>
        </div>
      )}

      {(stage === "now" || stage === "wait") && (
        <div className="absolute inset-0 z-20 flex items-center justify-center px-8">
          <span className="fade-slow text-center text-[1.6rem] font-light uppercase tracking-[0.55em] text-foreground">
            Ahora.
          </span>
        </div>
      )}

      {stage === "wait" && <ContinueIndicator onContinue={onContinue} delay={2200} />}
    </div>
  );
}
