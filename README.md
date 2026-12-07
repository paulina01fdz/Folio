# Folio

E-work fotográfico con portafolio editorial, preproducción 3D y entrega móvil. El proyecto está separado en dos aplicaciones que comparten identidad visual y datos mock:

| Carpeta | Stack | Estado |
| --- | --- | --- |
| `web/` | React 19 + TypeScript + Vite + Three.js + Tailwind | Fase 1 + portafolio |
| `mobile/` | React Native + Expo Router (SDK 58) | Fase 2 en curso |

## Qué incluye

### Web (`web/`)

- **Portafolio** (`/portfolio`): presentación de la fotógrafa, estadísticas, retrato, servicios, clientes y carrusel de trabajos con filtros, ficha de proyecto, paleta y créditos.
- **Simulador 3D + moodboard** (`/simulator`): luces key/fill/rim, temperatura, color, posición y plan de sesión.
- **Portal editorial** (`/portal`): selección de fotos, rating, crops y vista simulada de cliente.
- **Conexión móvil**: QR y descarga del APK en `/apk/folio-mobile.apk`.
- **Conceptos visuales** (`/conceptos`): tres propuestas frontend para explorar direcciones de diseño.

### Móvil (`mobile/`)

- **Portafolio**: misma presentación y carrusel horizontal de trabajos.
- **Proyectos**: sets, paleta, esquema de luces y plan de sesión.
- **Revisión**: selección de fotos por proyecto y resumen de entrega.
- **Captura**: minijuego completo de persecución y captura fotográfica (3 especies, 3 fotógrafas, joystick, IA de huida y encuadre).

## Skills de frontend

Las skills para los agentes están en `.github/skills/`:

- `editorial-visual-direction`: crea páginas con direcciones visuales distintas y coherentes con Folio.
- `performance-first-frontend`: prioriza accesibilidad y fluidez en equipos modestos, evitando animaciones por fotogramas y dependencias nuevas.

## Arranque

```bash
# Web
cd web
npm install
npm run dev

# Móvil (Expo)
cd mobile
npm install
npm start
```

## Verificación

```bash
cd web && npm run lint && npm run build
cd mobile && npm run lint && npm run typecheck
```

## APK

La app móvil se compila con Expo/EAS o localmente. Consulta `mobile/README.md` para los comandos y requisitos. El APK final debe colocarse en `web/public/apk/folio-mobile.apk`, que es la ruta que usa el QR de la web.

## Despliegue web + Android

1. **Android (nube, recomendado para no cargar el PC):**
   ```bash
   cd mobile
   npx eas-cli login
   npx eas-cli build --platform android --profile preview
   ```
   Descarga el APK desde el enlace del build de EAS.
2. **Web:** coloca el APK en `web/public/apk/folio-mobile.apk` si vas a actualizar el QR. Luego ejecuta:
   ```bash
   cd web
   npm run build
   ```
   Publica la carpeta `web/dist` en un hosting estático. Configura el fallback de rutas del hosting hacia `index.html` para que funcionen `/portfolio`, `/simulator`, `/portal` y `/conceptos`.
3. **Ambos:** despliega la web después de copiar el APK para que el QR descargue la versión nueva.

## Datos

Todo es frontend-only: datos mock en `entities/` y persistencia en `localStorage` en la web. No hay backend ni base de datos.
