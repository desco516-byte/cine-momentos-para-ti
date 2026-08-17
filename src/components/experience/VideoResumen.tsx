import { useState } from "react";
import { ContinueIndicator, PhraseSequence } from "./Atoms";
import { VIDEO_RESUMEN } from "@/experience/media";

export function VideoResumen({ onContinue }: { onContinue: () => void }) {
  const [ended, setEnded] = useState(false);
  const [phrasesDone, setPhrasesDone] = useState(false);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <video
        src={VIDEO_RESUMEN}
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          opacity: ended ? 0 : 1,
          transition: "opacity 2000ms ease",
        }}
        autoPlay
        playsInline
        preload="auto"
        onEnded={() => setEnded(true)}
        onError={() => setEnded(true)}
      />

      {ended && (
        <PhraseSequence
          lines={["Pero hay cosas que no caben en 10 segundos.", "Y esta es una de ellas."]}
          hold={4200}
          onDone={() => setPhrasesDone(true)}
        />
      )}

      {phrasesDone && <ContinueIndicator onContinue={onContinue} delay={1400} />}
    </div>
  );
}
