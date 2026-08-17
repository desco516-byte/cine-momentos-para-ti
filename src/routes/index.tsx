import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { Intro } from "@/components/experience/Intro";
import { Chapter } from "@/components/experience/Chapter";
import { Carta } from "@/components/experience/Carta";
import { Flores } from "@/components/experience/Flores";
import { VideoResumen } from "@/components/experience/VideoResumen";
import { Anillo, Novia, Final } from "@/components/experience/Finale";
import { CHAPTER_MEDIA, TRACKS } from "@/experience/media";
import { useMusic } from "@/experience/useMusic";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Para ti — una historia en diez capítulos" },
      {
        name: "description",
        content:
          "Una experiencia cinematográfica privada: recuerdos, una carta, flores y una pregunta que no cabe en una pantalla.",
      },
      { property: "og:title", content: "Para ti — una historia en diez capítulos" },
      {
        property: "og:description",
        content:
          "Una experiencia cinematográfica privada: recuerdos, una carta, flores y una pregunta que no cabe en una pantalla.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Experience,
});

const STEPS = [
  "intro",
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "carta",
  "flores",
  "video",
  "anillo",
  "novia",
  "final",
] as const;

function Experience() {
  const [step, setStep] = useState(0);
  const music = useMusic();
  const scene = STEPS[step];

  const next = useCallback(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), []);

  const start = useCallback(() => {
    music.play(TRACKS.one, 0.65);
    next();
  }, [music, next]);

  /** Transición musical al terminar el capítulo 05 */
  const toCarta = useCallback(() => {
    music.stop(TRACKS.one, 4000);
    setTimeout(() => music.play(TRACKS.two, 0.65, 4000), 1600);
    next();
  }, [music, next]);

  /** Transición musical al llegar al momento del anillo */
  const toAnillo = useCallback(() => {
    music.stop(TRACKS.two, 4000);
    setTimeout(() => music.play(TRACKS.three, 0.65, 4000), 1600);
    next();
  }, [music, next]);

  return (
    <main className="fixed inset-0 select-none overflow-hidden bg-black">
      <div key={scene} className="absolute inset-0" style={{ animation: "fade-slow 1600ms ease both" }}>
        {scene === "intro" && <Intro onStart={start} />}

        {scene === "c1" && (
          <Chapter
            number="01"
            name="Comienzo"
            items={CHAPTER_MEDIA["c1"]!}
            lines={["Y sin saberlo, ahí empezaba nuestra historia."]}
            onContinue={next}
          />
        )}

        {scene === "c2" && (
          <Chapter
            number="02"
            name="Primeros momentos"
            items={CHAPTER_MEDIA["c2"]!}
            lines={["Y poco a poco, empezamos a crear nuestros propios recuerdos."]}
            onContinue={next}
          />
        )}

        {scene === "c3" && (
          <Chapter
            number="03"
            name="Momentos divertidos"
            items={CHAPTER_MEDIA["c3"]!}
            phraseHold={4000}
            lines={[
              "Porque contigo, hasta las cosas más pequeñas terminan convirtiéndose en recuerdos enormes.",
            ]}
            onContinue={next}
          />
        )}

        {scene === "c4" && (
          <Chapter
            number="04"
            name="Momentos especiales"
            items={CHAPTER_MEDIA["c4"]!}
            phraseHold={5000}
            lines={["Hay momentos que pasan…", "…y otros que se quedan para siempre."]}
            onContinue={next}
          />
        )}

        {scene === "c5" && (
          <Chapter
            number="05"
            name="Lo que siento por ti"
            items={CHAPTER_MEDIA["c5"]!}
            phraseHold={5200}
            lines={[
              "Podría enseñarte cientos de recuerdos…",
              "Pero hay cosas que una foto no puede explicar.",
              "Y después de todos estos recuerdos, todavía me queda algo que quiero enseñarte.",
            ]}
            onContinue={toCarta}
          />
        )}

        {scene === "carta" && <Carta onContinue={next} />}

        {scene === "flores" && (
          <Flores
            onContinue={next}
            onDuck={() => music.setVolume(TRACKS.two, 0.14, 2200)}
            onRestore={() => music.setVolume(TRACKS.two, 0.65, 2600)}
          />
        )}

        {scene === "video" && <VideoResumen onContinue={toAnillo} />}

        {scene === "anillo" && <Anillo onContinue={next} />}

        {scene === "novia" && <Novia onContinue={next} />}

        {scene === "final" && <Final onFadeOutMusic={() => music.stop(TRACKS.three, 9000)} />}
      </div>
    </main>
  );
}
