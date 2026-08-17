import { useState } from "react";
import { CinematicVeil, ContinueIndicator, PhraseSequence } from "./Atoms";
import { BACKGROUNDS, CARTA_IMAGE } from "@/experience/media";

type Stage = "phrase" | "envelope" | "opening" | "letter";

export function Carta({ onContinue }: { onContinue: () => void }) {
  const [stage, setStage] = useState<Stage>("phrase");

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <img
        src={BACKGROUNDS.carta}
        alt=""
        aria-hidden
        className="drift absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <CinematicVeil strength={0.9} />

      {stage === "phrase" && (
        <PhraseSequence
          lines={["Hay algo que quiero que leas."]}
          hold={3800}
          onDone={() => setStage("envelope")}
        />
      )}

      {(stage === "envelope" || stage === "opening") && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-10">
          <button
            type="button"
            aria-label="Abrir la carta"
            onClick={() => {
              if (stage !== "envelope") return;
              setStage("opening");
              setTimeout(() => setStage("letter"), 1700);
            }}
            className="fade-slow relative block"
            style={{
              transition: "transform 1600ms cubic-bezier(0.22,1,0.36,1), opacity 1200ms ease",
              transform: stage === "opening" ? "scale(1.35)" : "scale(1)",
              opacity: stage === "opening" ? 0 : 1,
            }}
          >
            <svg
              width="188"
              height="126"
              viewBox="0 0 188 126"
              fill="none"
              className="drop-shadow-[0_18px_40px_rgba(0,0,0,0.8)]"
            >
              <rect
                x="1"
                y="1"
                width="186"
                height="124"
                rx="2"
                fill="rgba(255,252,244,0.07)"
                stroke="var(--line-soft)"
              />
              <path
                d="M1 3 L94 72 L187 3"
                stroke="var(--gold)"
                strokeOpacity="0.7"
                fill="none"
                style={{
                  transformOrigin: "94px 3px",
                  transform: stage === "opening" ? "rotateX(170deg)" : "rotateX(0deg)",
                  transition: "transform 1400ms cubic-bezier(0.22,1,0.36,1)",
                }}
              />
              <path d="M1 123 L70 62 M187 123 L118 62" stroke="var(--line-soft)" fill="none" />
            </svg>
          </button>
          <span className="mt-10 text-[0.6rem] font-light uppercase tracking-[0.42em] text-foreground/40">
            toca el sobre
          </span>
        </div>
      )}

      {stage === "letter" && (
        <>
          <div className="absolute inset-0 z-20 overflow-y-auto overscroll-contain px-5 py-14">
            <img
              src={CARTA_IMAGE}
              alt="Carta"
              className="fade-slow mx-auto w-full max-w-[560px] rounded-[2px] shadow-[0_30px_80px_rgba(0,0,0,0.9)]"
            />
            <div className="h-32" />
          </div>
          <ContinueIndicator
            onContinue={onContinue}
            delay={9000}
            full={false}
            label="cuando estés lista"
          />
        </>
      )}
    </div>
  );
}
