import { useEffect, useRef, useState } from "react";
import type { MediaItem } from "@/experience/media";

/**
 * Secuencia cinematográfica: pantalla completa, crossfades lentos,
 * zoom tipo cámara. Nunca una cuadrícula.
 */
export function MediaSequence({
  items,
  onComplete,
  zoomDirection = "in",
}: {
  items: MediaItem[];
  onComplete: () => void;
  zoomDirection?: "in" | "out";
}) {
  const [index, setIndex] = useState(0);
  const doneRef = useRef(false);

  const advance = () => {
    if (index < items.length - 1) setIndex((i) => i + 1);
    else if (!doneRef.current) {
      doneRef.current = true;
      onComplete();
    }
  };

  const current = items[index];
  const previous = index > 0 ? items[index - 1] : null;

  useEffect(() => {
    if (!current || current.type !== "image") return;
    const t = setTimeout(advance, current.duration ?? 5000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  if (!current) return null;

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {previous && previous.type === "image" && (
        <img
          key={`prev-${index}`}
          src={previous.src}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-0"
          style={{ transition: "opacity 1600ms ease" }}
        />
      )}

      {current.type === "image" ? (
        <img
          key={`cur-${index}`}
          src={current.src}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover ${
            zoomDirection === "in" ? "ken-in" : "ken-out"
          }`}
          style={{
            objectPosition: current.focus ?? "center",
            animationDuration: `${(current.duration ?? 5000) + 2200}ms`,
          }}
        />
      ) : (
        <video
          key={`vid-${index}`}
          src={current.src}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          playsInline
          preload="auto"
          onEnded={advance}
          onError={advance}
        />
      )}

      {/* precarga solo del siguiente elemento */}
      {(() => {
        const next = items[index + 1];
        return next && next.type === "image" ? (
          <link rel="preload" as="image" href={next.src} />
        ) : null;
      })()}

      <div className="crossfade pointer-events-none absolute inset-0" key={`fx-${index}`} />
    </div>
  );
}
