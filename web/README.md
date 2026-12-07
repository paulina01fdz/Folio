# Folio Web — Fase 1 + portafolio

Prototipo frontend de e-work integral para fotógrafos. Sin backend: datos mock y persistencia en `localStorage`.

## Stack
- React 19 + TypeScript + Vite
- Three.js vía `@react-three/fiber` + `@react-three/drei`
- Tailwind CSS v4
- Zustand (estado local)
- React Router
- `qrcode.react` (QR de descarga APK)
- Arquitectura Feature-Sliced Design (FSD)

## Módulos
- **Portafolio** (`/portfolio`): presentación de la fotógrafa, perfil, servicios y clientes, carrusel de trabajos con filtros por categoría y ficha de proyecto con paleta, créditos y acceso al portal.
- **Simulador 3D + Moodboard** (`/simulator`): luces key/fill/rim con intensidad, ángulo, temperatura, color y posición; escena 3D interactiva; moodboard, paleta y bloques de sesión.
- **Portal editorial** (`/portal`): galería con selección, rating, crops, y vista simulada de revisión para cliente.
- **Conexión móvil**: sección con QR y enlace a `/apk/folio-mobile.apk`.

## Estructura FSD
```text
src/
  app/        # router, providers
  pages/      # home, portfolio, simulator, portal
  widgets/    # layout, hero, portfolio-intro, portfolio-about, qr-download
  features/   # lighting-simulator, moodboard, editorial-gallery, client-review, portfolio-carousel
  entities/   # project (mock + store + heroProjects), portfolio (mock), photo
  shared/     # types, lib, styles
```

## Comandos
```bash
npm install
npm run dev
npm run build
npm run lint
```

## APK
La app móvil vive en `../mobile` (Expo + Expo Router). Genera el APK con `npm run build:apk` dentro de `mobile/` o con EAS Build. El archivo final debe quedar en `public/apk/folio-mobile.apk`; el QR apunta a esa ruta.
