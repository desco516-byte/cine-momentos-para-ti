# Cómo poner en marcha este proyecto localmente

## 1. Requisitos
- Node.js 20+ (o Bun, que es lo que usa Lovable)
- npm o bun

## 2. Instalar dependencias
```sh
npm install
# o si prefieres bun (igual que Lovable):
bun install
```

## 3. Regenerar los componentes de src/components/ui/ (shadcn/ui)

Esta copia NO incluye los ~44 archivos de `src/components/ui/` porque son
componentes estándar de shadcn/ui (idénticos en cualquier proyecto, no
personalizados). Regenéralos así:

```sh
npx shadcn@latest add accordion alert-dialog alert aspect-ratio avatar badge \
  breadcrumb button calendar card carousel chart checkbox collapsible command \
  context-menu dialog drawer dropdown-menu form hover-card input-otp input \
  label menubar navigation-menu pagination popover progress radio-group \
  resizable scroll-area select separator sheet sidebar skeleton slider \
  sonner switch table tabs textarea toggle-group toggle tooltip
```

Esto usa la configuración ya incluida en `components.json` (style: new-york,
baseColor: slate, aliases @/components, @/lib, @/hooks) así que los archivos
generados encajarán directamente con las importaciones ya existentes en el
proyecto (@/components/ui/...).

## 4. Recuperar los assets binarios (imágenes de fallback + favicon)

Estos 5 archivos NO se pudieron copiar por lectura de texto y hay que
traerlos aparte, idealmente exportando el proyecto a GitHub desde Lovable
(Project Settings → GitHub → Connect/Transfer) y copiándolos desde ahí:

- public/favicon.ico
- src/assets/fallback-01.jpg
- src/assets/fallback-02.jpg
- src/assets/fallback-carta.jpg
- src/assets/fallback-flores.jpg

Como alternativa temporal, puedes sustituirlos por cualquier imagen JPG/ICO
con esos mismos nombres mientras subes tus fotos y vídeos reales — el código
seguirá funcionando igual.

## 5. Crear las carpetas de tus recuerdos reales (aún vacías)

```sh
mkdir -p public/media/01-comienzo
mkdir -p public/media/02-primeros-momentos
mkdir -p public/media/03-momentos-divertidos
mkdir -p public/media/04-momentos-especiales
mkdir -p public/media/05-lo-que-siento
mkdir -p public/media/08-video-resumen
mkdir -p public/music
```

Luego sube tus fotos/vídeos/música ahí y actualiza las rutas en
`src/experience/media.ts` (ya tiene comentarios guía en cada capítulo).

## 6. Arrancar en desarrollo

```sh
npm run dev
# o
bun run dev
```

Esto regenerará automáticamente `src/routeTree.gen.ts` — no lo edites a mano.
