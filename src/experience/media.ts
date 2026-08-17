/**
 * ─────────────────────────────────────────────────────────────
 *  MEDIA MANIFEST — contenido real (completo)
 * ─────────────────────────────────────────────────────────────
 *  Los archivos viven en `public/media/...` y `public/music/...`
 *  y se referencian aquí por ruta (no por import, ya que son
 *  assets estáticos servidos directamente desde /public).
 *
 *  Dentro de cada capítulo, las fotos y vídeos están ordenados
 *  por fecha de captura real (metadata EXIF), combinando todos
 *  los formatos originales (jpg, HEIC, MOV) en una sola línea
 *  temporal coherente por capítulo.
 * ─────────────────────────────────────────────────────────────
 */

export type MediaItem = {
  type: "image" | "video";
  src: string;
  /** ms que permanece en pantalla (solo imágenes) */
  duration?: number;
  /** encuadre cinematográfico */
  focus?: string;
};

export const CHAPTER_MEDIA = {
  // 01 - COMIENZO
  c1: [
    { type: "image", src: "/media/01-comienzo/01.jpg", duration: 5200 },
    { type: "image", src: "/media/01-comienzo/02.jpg", duration: 5200 },
    { type: "image", src: "/media/01-comienzo/03.jpg", duration: 5200 },
    { type: "video", src: "/media/01-comienzo/04.mp4" },
  ],
  // 02 - PRIMEROS MOMENTOS
  c2: [
    { type: "image", src: "/media/02-primeros-momentos/01.jpg", duration: 5000 },
    { type: "video", src: "/media/02-primeros-momentos/02.mp4" },
    { type: "image", src: "/media/02-primeros-momentos/03.jpg", duration: 5000 },
    { type: "image", src: "/media/02-primeros-momentos/04.jpg", duration: 5000 },
    { type: "video", src: "/media/02-primeros-momentos/05.mp4" },
    { type: "image", src: "/media/02-primeros-momentos/06.jpg", duration: 5000 },
  ],
  // 03 - MOMENTOS DIVERTIDOS (ritmo algo más rápido)
  c3: [
    { type: "image", src: "/media/03-momentos-divertidos/01.jpg", duration: 3200 },
    { type: "image", src: "/media/03-momentos-divertidos/02.jpg", duration: 3200 },
    { type: "image", src: "/media/03-momentos-divertidos/03.jpg", duration: 3200 },
    { type: "video", src: "/media/03-momentos-divertidos/04.mp4" },
    { type: "video", src: "/media/03-momentos-divertidos/05.mp4" },
  ],
  // 04 - MOMENTOS ESPECIALES (ritmo lento)
  c4: [
    { type: "image", src: "/media/04-momentos-especiales/01.jpg", duration: 6800 },
    { type: "image", src: "/media/04-momentos-especiales/02.jpg", duration: 6800 },
    { type: "image", src: "/media/04-momentos-especiales/03.jpg", duration: 6800 },
    { type: "image", src: "/media/04-momentos-especiales/04.jpg", duration: 6800 },
    { type: "image", src: "/media/04-momentos-especiales/05.jpg", duration: 6800 },
    { type: "image", src: "/media/04-momentos-especiales/06.jpg", duration: 6800 },
    { type: "video", src: "/media/04-momentos-especiales/07.mp4" },
  ],
  // 05 - LO QUE SIENTO POR TI
  c5: [
    { type: "image", src: "/media/05-lo-que-siento/01.jpg", duration: 6000 },
    { type: "image", src: "/media/05-lo-que-siento/02.jpg", duration: 6000 },
    { type: "image", src: "/media/05-lo-que-siento/03.jpg", duration: 6000 },
    { type: "image", src: "/media/05-lo-que-siento/04.jpg", duration: 6000 },
    { type: "image", src: "/media/05-lo-que-siento/05.jpg", duration: 6000 },
    { type: "image", src: "/media/05-lo-que-siento/06.jpg", duration: 6000 },
    { type: "video", src: "/media/05-lo-que-siento/07.mp4" },
  ],
} satisfies Record<string, MediaItem[]>;

export const BACKGROUNDS = {
  // Reutiliza la primera foto real del capítulo 1 (no había carpeta propia para el intro)
  intro: "/media/01-comienzo/01.jpg",
  carta: "/media/06-carta/fondo.jpg",
  flores: "/media/07-flores/fondo.jpg",
  anillo: "/media/09-anillo/fondo.jpg",
  // No había carpeta propia para "novia" — comparte fondo con el final
  novia: "/media/10-final/fondo.jpg",
  final: "/media/10-final/fondo.jpg",
};

/** carta.png (en realidad un PDF de 3 páginas) — unidas verticalmente en una sola imagen scrolleable */
export const CARTA_IMAGE = "/media/06-carta/carta.jpg";

/** 08 - VIDEO RESUMEN */
export const VIDEO_RESUMEN = "/media/08-video-resumen/video-resumen.mp4";

/** Música real */
export const TRACKS = {
  /** Lettre à une femme — capítulos 1 a 5 */
  one: "/music/lettre-a-une-femme.mp3",
  /** Par amour — desde la carta hasta el vídeo resumen */
  two: "/music/par-amour.mp3",
  /** Extra — momento del anillo hasta el final */
  three: "/music/extra.mp3",
};
