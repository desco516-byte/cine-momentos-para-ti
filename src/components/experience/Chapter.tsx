import { useEffect, useState } from "react";
import { MediaSequence } from "./MediaSequence";
import { ChapterTitle, CinematicVeil, ContinueIndicator, PhraseSequence } from "./Atoms";
import type { MediaItem } from "@/experience/media";

type Stage = "title" | "media" | "phrases" | "wait";

export function Chapter({
  number,
  name,
  items,
  lines,
  phraseHold = 4200,
  onContinue,
}: {
  number: string;
  name: string;
  items: MediaItem[];
  lines: string[];
  phraseHold?: number;
  onContinue: () => void;
}) {
  const [stage, setStage] = useState<Stage>("title");

  useEffect(() => {
    const t = setTimeout(() => setStage("media"), 3000);
    return () => clearTimeout(t);
  }, []);

  const last = items[items.length - 1];
  const frozen = last && last.type === "image" ? last.src : null;

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {stage === "title" || stage === "media" ? (
        <MediaSequence items={items} onComplete={() => setStage("phrases")} />
      ) : (
        <div className="absolute inset-0">
          {frozen ? (
            <img src={frozen} alt="" aria-hidden className="drift absolute inset-0 h-full w-full object-cover" />
          ) : null}
          <CinematicVeil strength={0.68} />
        </div>
      )}

      {stage === "title" && <ChapterTitle index={number} name={name} />}

      {stage === "phrases" && (
        <PhraseSequence lines={lines} hold={phraseHold} onDone={() => setStage("wait")} />
      )}

      {stage === "wait" && (
        <ContinueIndicator onContinue={onContinue} delay={1200} />
      )}
    </div>
  );
}
