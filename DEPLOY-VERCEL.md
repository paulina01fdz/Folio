# Folio — despliegue en Vercel y mapa completo del proyecto

Documento de referencia para publicar Folio, actualizar el APK del QR y entender qué hay construido, con qué stack y con qué “skills”.

> **Estado actual:** desplegado en producción.
>
> - URL: **https://folio-hazel-iota.vercel.app**
> - Proyecto Vercel: `paulinas-projects-818b1510/folio`
> - APK servido: `37.681.102 bytes`, SHA-256 `e02b3f67…0468c`
> - Rutas verificadas: `/`, `/portfolio`, `/simulator`, `/portal`, `/conceptos`, `/apk/folio-mobile.apk`

---

## 1. Qué se despliega (y qué no)

| Parte | Ruta | Dónde vive en producción | Qué hace |
| --- | --- | --- | --- |
| Web editorial | `web/` | **Vercel** (estático) | Portafolio, simulador 3D, portal editorial, conceptos y descarga del APK |
| APK Android | `web/public/apk/folio-mobile.apk` | **Vercel** (archivo estático) | App móvil instalable; el QR apunta aquí |
| App móvil | `mobile/` | No va a Vercel por defecto | Se compila a APK con Gradle/EAS. *Opcional:* también se puede exportar a web y desplegar como segundo proyecto Vercel |

No hay backend, base de datos, API ni autenticación. Todo es frontend y datos mock. Por eso Vercel solo necesita servir archivos estáticos.

**APK actual incluido:**

- Paquete: `studio.folio.mobile`
- Tamaño: `37.681.102 bytes` (~36 MB)
- SHA-256: `e02b3f671597e8cf96ee05609406c114dcf89ffcfa8e30073689a1541800468c`
- Firma: clave debug de Android (V2). Se instala encima de la versión anterior.

---

## 2. Requisitos

- Cuenta gratuita en [vercel.com](https://vercel.com) (Vercel exige login; no hay forma de publicar sin cuenta).
- Node.js 22.12 o superior en la PC. Verifica con:
  ```bash
  node -v
  npm -v
  ```
- El APK ya está en `web/public/apk/folio-mobile.apk` (no borrarlo).
- Opcional para Git: cuenta de GitHub y `git` instalado.

> Plan Hobby de Vercel: gratis para proyectos personales/no comerciales. Si Folio se usa comercialmente, corresponde plan Pro.

---

## 3. Verificar antes de desplegar

```bash
cd /home/casitacats/Documents/folio/web
npm install
npm run build
```

Debe terminar con algo como:

```text
✓ built in ~3s
dist/index.html
dist/assets/...
dist/apk/folio-mobile.apk
```

Comprueba que el APK viajó al build:

```bash
ls -lh dist/apk/folio-mobile.apk
sha256sum dist/apk/folio-mobile.apk
```

Debe pesar ~36 MB y el hash debe ser `e02b3f67…0468c` (o el del APK más reciente que hayas generado).

También puedes validar la app móvil sin SDK:

```bash
cd ../mobile
npm run typecheck
npm run lint
```

---

## 4. Opción A — Vercel CLI (recomendada si no usas Git)

Esta opción sube el proyecto desde tu PC y lo compila en Vercel. No necesitas repositorio.

### 4.1 Instalar/ejecutar la CLI

No hace falta instalarla globalmente:

```bash
cd /home/casitacats/Documents/folio/web
npx vercel@latest login
```

Se abre el navegador para iniciar sesión. Si la PC no abre navegador, la CLI muestra un enlace para pegar en el teléfono.

### 4.2 Primer despliegue (preview)

```bash
cd /home/casitacats/Documents/folio/web
npx vercel@latest
```

Responde:

- **Set up and deploy?** → `Y`
- **Which scope?** → tu cuenta
- **Link to existing project?** → `N`
- **What's your project's name?** → `folio`
- **In which directory is your code located?** → `./`
- **Want to modify these settings?** → `N`

La CLI detecta Vite, ejecuta `npm run build` y publica `dist`.

### 4.3 Despliegue a producción

```bash
cd /home/casitacats/Documents/folio/web
npx vercel@latest --prod
```

Al final imprime la URL de producción, por ejemplo:

```text
https://folio.vercel.app
```

Esa URL ya sirve:

- `https://folio.vercel.app/`
- `https://folio.vercel.app/portfolio`
- `https://folio.vercel.app/simulator`
- `https://folio.vercel.app/portal`
- `https://folio.vercel.app/conceptos`
- `https://folio.vercel.app/apk/folio-mobile.apk`

### 4.4 Redespliegue tras cambios

```bash
cd /home/casitacats/Documents/folio/web
npm run build        # opcional, para probar en local
npx vercel@latest --prod
```

---

## 5. Opción B — GitHub + panel de Vercel

### 5.1 Crear el repositorio

Desde la raíz del proyecto:

```bash
cd /home/casitacats/Documents/folio
git init -b main
git add .
git commit -m "Folio: web editorial, juego de captura y APK"
git remote add origin https://github.com/TU-USUARIO/folio.git
git push -u origin main
```

El `.gitignore` de la raíz ya excluye `node_modules`, `dist`, `android/`, `.expo`, `.tmp` y logs. El APK **sí** se commitea porque está en `web/public/apk/`.

> GitHub avisa a partir de 50 MB y bloquea archivos de más de 100 MB. El APK actual (~36 MB) entra sin problema.

### 5.2 Importar en Vercel

1. Entra a [vercel.com/new](https://vercel.com/new).
2. Importa el repositorio `folio`.
3. En **Root Directory** selecciona **`web`** (muy importante; no la raíz).
4. Framework Preset: **Vite**.
5. Build Command: `npm run build`.
6. Output Directory: `dist`.
7. Deploy.

Vercel leerá `web/vercel.json`, así que las rutas y la caché del APK quedan configuradas solas.

### 5.3 Actualizaciones

Cada `git push` a `main` dispara un despliegue nuevo:

```bash
git add .
git commit -m "Actualizar APK / contenido"
git push
```

---

## 6. Qué hace `web/vercel.json`

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [
    {
      "source": "/apk/folio-mobile.apk",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" }]
    }
  ]
}
```

- **`rewrites`**: Folio usa React Router (`BrowserRouter`). Sin esta regla, entrar directo a `/portfolio` o recargar en esa ruta daría 404. Vercel sirve los archivos existentes (JS, CSS, APK) y manda el resto a `index.html`.
- **`headers` del APK**: evita que el navegador o Vercel sigan sirviendo un APK viejo en caché cuando publiques uno nuevo.
- **`framework` / `buildCommand` / `outputDirectory`**: dejan explícito el build de Vite.

También se añadió `mobile/vercel.json` para el despliegue opcional de la app móvil como web (ver sección 9).

---

## 7. Verificación después de desplegar

### 7.1 Rutas

Abre en el navegador, una por una (no solo desde enlaces internos, también recargando con F5):

- `/`
- `/portfolio`
- `/simulator`
- `/portal`
- `/conceptos`

Todas deben cargar, no dar 404.

### 7.2 APK

```bash
curl -I https://TU-DOMINIO.vercel.app/apk/folio-mobile.apk
curl -s -o /tmp/folio.apk -w "%{http_code} %{size_download}\n" \
  https://TU-DOMINIO.vercel.app/apk/folio-mobile.apk
sha256sum /tmp/folio.apk
```

Esperado: `200`, tamaño ~37.681.102 bytes y el hash del APK publicado.

### 7.3 QR

El QR se genera en `web/src/widgets/qr-download/ui/QrDownloadSection.tsx` con:

```ts
const APK_URL = `${window.location.origin}/apk/folio-mobile.apk`
```

Es decir, **toma el dominio real desde el que se abre la página**. En Vercel el QR apuntará automáticamente a `https://TU-DOMINIO.vercel.app/apk/folio-mobile.apk`, sin tocar código. Si ves la URL vieja de `192.168.1.6`, recarga con `Ctrl+Shift+R` o prueba en incógnito.

### 7.4 Instalación en el teléfono

1. Escanea el QR desde la web publicada.
2. Descarga el APK.
3. Android pedirá permitir “instalar apps desconocidas” para el navegador; acepta.
4. Se instala encima de la versión anterior (misma firma y paquete).
5. Abre **Captura** → elige fotógrafa → **Entrar al campo**.

---

## 8. Actualizar el APK en el futuro

### 8.1 Compilar el APK

**Opción local (sin login):**

```bash
cd /home/casitacats/Documents/folio/mobile
export JAVA_HOME=/home/casitacats/.gradle/jdks/eclipse_adoptium-17-amd64-linux.2
export ANDROID_HOME=$HOME/Android/Sdk
npm run build:apk
```

El script `scripts/build-apk.sh` hace `expo prebuild`, compila solo `arm64-v8a` y copia el resultado a `../web/public/apk/folio-mobile.apk`.

**Opción EAS (nube, requiere cuenta Expo):**

```bash
cd /home/casitacats/Documents/folio/mobile
npx eas-cli login
npx eas-cli build -p android --profile preview
```

Descarga el APK y cópialo:

```bash
cp /ruta/al/nuevo.apk ../web/public/apk/folio-mobile.apk
```

### 8.2 Publicar

```bash
cd /home/casitacats/Documents/folio/web
npm run build
npx vercel@latest --prod
```

Si usas Git:

```bash
git add web/public/apk/folio-mobile.apk
git commit -m "Actualizar APK"
git push
```

### 8.3 Versión

`android/app/build.gradle` usa `versionCode 1` / `versionName "1.0.0"` desde `app.json`. Para una entrega “nueva” en tiendas o para distinguir versiones, sube `version` en `mobile/app.json` antes de compilar. Para instalar encima de la app actual no es obligatorio mientras la firma sea la misma.

---

## 9. Opcional — jugar Folio en el navegador (segundo proyecto Vercel)

La app de `mobile/` también se exporta a web (React Native Web + Expo Router). Es útil para probar el juego sin instalar el APK.

### 9.1 Probar la exportación

```bash
cd /home/casitacats/Documents/folio/mobile
npx expo export --platform web
ls -lh dist
```

Se genera `mobile/dist` con `index.html` y los bundles de `_expo/static/js/web/`, incluido `capture-*.js` (el juego).

### 9.2 Desplegar como proyecto aparte

**No lo mezcles con el sitio editorial**: usa un proyecto/URL distinto (por ejemplo `folio-play.vercel.app`), porque ambos son SPAs y tienen assets en rutas absolutas.

```bash
cd /home/casitacats/Documents/folio/mobile
npx vercel@latest
```

Responde:

- Link to existing project → `N`
- Project name → `folio-play`
- Directory → `./`
- Modify settings → `N` (Vercel leerá `mobile/vercel.json`)

Luego:

```bash
npx vercel@latest --prod
```

`mobile/vercel.json` define:

```json
{
  "framework": null,
  "buildCommand": "npx expo export --platform web",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

La app queda en `https://folio-play.vercel.app`; el juego, en `/capture`.

> El APK del QR sigue siendo la vía principal para el teléfono. El despliegue web de la app móvil es un extra de prueba, no reemplaza al APK.

---

## 10. Dominio personalizado

1. Vercel → tu proyecto → **Settings → Domains**.
2. Añade `folio.tudominio.com`.
3. En tu proveedor DNS crea el registro que Vercel indique (normalmente `CNAME` a `cname.vercel-dns.com`).
4. Espera la verificación y el certificado HTTPS automático.

El QR se actualizará solo al abrir la web desde el dominio nuevo, porque usa `window.location.origin`.

---

## 11. Problemas comunes

| Síntoma | Causa | Solución |
| --- | --- | --- |
| 404 al recargar `/portfolio` | Faltan rewrites SPA | Verifica que `web/vercel.json` esté en la raíz del proyecto Vercel y que Root Directory sea `web` |
| Build falla con “No package.json” | Root Directory quedó en la raíz del repo | Cámbialo a `web` en Settings → General |
| `/apk/folio-mobile.apk` da 404 | El APK no está en `web/public/apk/` o no se commiteó | Colócalo ahí y vuelve a desplegar |
| El QR apunta a `192.168.1.6` | Estás viendo una copia cacheada o el build viejo | Recarga forzada/incógnito y redespliega |
| Se descarga el APK viejo | Caché del navegador/CDN | El header `Cache-Control` ya lo evita; si persiste, cambia el nombre del archivo o añade `?v=2` |
| Build falla por Node | Versión antigua | Usa Node 22.12+ (`node -v`); `web/package.json` ya declara `engines` |
| GitHub rechaza el push | Archivo >100 MB | El APK actual tiene ~36 MB; si crece, usa Git LFS o publica el APK fuera del repo |
| `tsc` falla en Vercel pero no en local | Dependencias distintas | Borra `node_modules` y `package-lock.json` no; ejecuta `npm ci` local y vuelve a probar |
| La app móvil web carga en blanco | Ruta sin rewrite o assets absolutos | Despliega `mobile/` como proyecto propio, no bajo un subpath del sitio editorial |

---

## 12. Skills que usamos

### 12.1 Skills del repositorio (`.github/skills/`)

Estas dos skills son instrucciones para agentes que trabajen en Folio. Están versionadas en el repo.

#### `editorial-visual-direction`

**Cuándo se usa:** al crear o revisar una página/concepto visual de Folio.

- Da a cada página una dirección de arte clara y visibly distinta del portafolio oscuro y cálido existente.
- Construye jerarquía con composición, tipografía, espaciado y color restringido, no con decoración.
- Mantiene la historia anclada en la fotografía y el estudio; reutiliza contenido existente.
- Diseño responsive y conserva rutas/comportamiento compartido.
- Solo frontend: sin APIs, backend, auth ni servicios de datos.
- Reutiliza React, TypeScript, Tailwind y CSS existentes; no añade dependencias.

#### `performance-first-frontend`

**Cuándo se usa:** junto a la skill visual, al implementar cualquier interacción del frontend.

- HTML semántico, estado de React solo para interacciones reales y transiciones CSS para movimiento pequeño.
- Evita canvas, bucles de animación continuos, secuencias grandes de imágenes, sprite sheets y renders de React por fotograma salvo que la función realmente lo exija.
- Respeta `prefers-reduced-motion`; foco de teclado visible y controles etiquetados.
- Layouts responsive y usables con touch, teclado y lector de pantalla.
- Reutiliza paquetes y datos locales; no añade dependencias ni comportamiento de backend.
- Verifica build de producción y TypeScript antes de dar por terminado.

> El juego de captura es la excepción consciente: usa un game loop con `setInterval` y estado mutable por refs porque es un juego en tiempo real. Está aislado en `ChaseArena.tsx` y limitado a ~30 fps.

### 12.2 Skills técnicas aplicadas

| Skill / tecnología | Dónde se usa |
| --- | --- |
| React 19 + TypeScript estricto | Web y móvil |
| Vite 8 | Build de `web/` |
| Tailwind CSS 4 | Estilos de `web/` |
| Three.js / React Three Fiber / Drei | Escena 3D del simulador de luces |
| Zustand | Estado del portal editorial y proyectos |
| React Router 7 | Rutas de `web/` |
| `qrcode.react` | QR de descarga del APK |
| Expo SDK 58 / React Native 0.88 | App móvil |
| Expo Router | Rutas por archivos de `mobile/src/app` |
| React Native Web | Exportación opcional de la app a navegador |
| Metro | Bundler de Expo |
| Reanimated / Worklets / Screens | Dependencias nativas usadas por Expo/RN |
| Gradle + Android SDK + JDK 17 | Compilación local del APK |
| `PanResponder` + game loop | Joystick y simulación del juego |
| Feature-Sliced Design (FSD) | Organización `app / pages / widgets / features / entities / shared` |
| Performance-first | Evitar dependencias nuevas y animaciones por fotograma en la web |

### 12.3 Skills del agente OpenCode

El entorno del agente tiene además:

- `opencode`: uso/configuración de OpenCode (no forma parte de la app).
- `report`: recopilar diagnóstico y reportar bugs de OpenCode (no forma parte de la app).

No se usan en runtime ni afectan el despliegue.

---

## 13. Stack

### Web (`web/`)

- React 19, React DOM 19
- TypeScript 7
- Vite 8 + `@vitejs/plugin-react`
- Tailwind CSS 4 vía `@tailwindcss/vite`
- Three.js + `@react-three/fiber` + `@react-three/drei`
- Zustand
- React Router DOM 7
- `qrcode.react`
- `clsx`
- Oxlint

### Móvil (`mobile/`)

- Expo SDK 58
- React Native 0.88
- React 19
- Expo Router 58
- `expo-image`, `expo-linear-gradient`, `expo-linking`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `expo-constants`
- `react-native-safe-area-context`, `react-native-screens`, `react-native-web`
- TypeScript 6 estricto
- ESLint con `eslint-config-expo`
- Android nativo generado con `expo prebuild` (Gradle)

---

## 14. Estructura del código

### 14.1 Raíz

```text
folio/
├── .github/
│   └── skills/
│       ├── editorial-visual-direction/SKILL.md
│       └── performance-first-frontend/SKILL.md
├── .gitignore                 # añadido para el repo raíz
├── README.md
├── DEPLOY-VERCEL.md           # este documento
├── web/                       # sitio editorial (Vercel)
│   ├── public/
│   │   ├── apk/folio-mobile.apk   # APK que descarga el QR
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── vercel.json            # rewrites + cache del APK
│   ├── vite.config.ts
│   └── dist/                  # build local (no se commitea)
└── mobile/                    # app React Native/Expo
    ├── app.json               # nombre, slug, package Android
    ├── eas.json               # perfil preview → APK
    ├── package.json
    ├── vercel.json            # deploy opcional de la app como web
    ├── scripts/build-apk.sh
    ├── src/
    ├── assets/
    └── android/               # generado por prebuild (no se commitea)
```

### 14.2 Web (`web/src`)

```text
web/src/
├── main.tsx                   # createRoot + AppRouter
├── index.css                  # Tailwind, tokens, estilos editoriales
├── app/
│   └── router/AppRouter.tsx   # BrowserRouter y rutas
├── pages/
│   ├── home/ui/HomePage.tsx
│   ├── portfolio/ui/PortfolioPage.tsx
│   ├── simulator/ui/SimulatorPage.tsx
│   ├── portal/ui/PortalPage.tsx
│   └── showcase/ui/           # /conceptos: ConceptIndex, Atlas, Chromatic
├── widgets/
│   ├── layout/ui/AppLayout.tsx
│   ├── hero/ui/               # HeroSection + AvatarScene (3D)
│   ├── portfolio-intro/ui/PortfolioIntro.tsx
│   └── qr-download/ui/QrDownloadSection.tsx   # QR dinámico del APK
├── features/
│   ├── lighting-simulator/ui/ # controles + escena de luces
│   ├── moodboard/ui/MoodboardPanel.tsx
│   ├── editorial-gallery/ui/EditorialGallery.tsx
│   ├── client-review/ui/ClientReview.tsx
│   └── portfolio-carousel/ui/PortfolioCarousel.tsx
├── entities/
│   ├── portfolio/model/data.ts
│   ├── project/model/         # mock, heroProjects, store Zustand
│   └── photo/model/
└── shared/
    ├── lib/storage.ts         # persistencia localStorage
    ├── types/index.ts
    └── ui/AvatarStack.tsx
```

### 14.3 Móvil (`mobile/src`)

```text
mobile/src/
├── app/                       # Expo Router (rutas por archivo)
│   ├── _layout.tsx            # layout raíz
│   ├── +not-found.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx        # barra de tabs
│   │   ├── index.tsx          # Portafolio
│   │   ├── projects.tsx       # Proyectos
│   │   ├── review.tsx         # Revisión
│   │   └── capture.tsx        # Captura → CaptureGame
│   ├── work/[id].tsx          # ficha de trabajo
│   └── project/[id].tsx       # detalle de proyecto
├── entities/
│   ├── game/model/
│   │   ├── data.ts            # especies, fotógrafas, CHASE, EXPEDITION
│   │   └── index.ts
│   ├── portfolio/model/data.ts
│   └── project/model/data.ts
├── features/
│   ├── photo-hunt/
│   │   ├── lib/scoring.ts     # estrellas, precisión, crítica
│   │   ├── model/usePhotoHunt.ts
│   │   └── ui/
│   │       ├── CaptureGame.tsx   # intro, cacería, resultado, resumen
│   │       └── ChaseArena.tsx    # arena, joystick, IA, disparo
│   └── portfolio-carousel/ui/PortfolioCarousel.tsx
├── widgets/
│   ├── portfolio-header/ui/PortfolioHeader.tsx
│   └── portfolio-about/ui/PortfolioAbout.tsx
└── shared/
    ├── theme/index.ts         # colores, fuentes, espaciado, radios
    └── ui/                    # Button, Chip, Screen, SectionLabel
```

---

## 15. Cómo funciona el juego de captura

Archivo de entrada: `mobile/src/app/(tabs)/capture.tsx` → `CaptureGame`.

### Flujo de estados

`usePhotoHunt` maneja cuatro fases:

1. **`intro`**: presentación, elección entre Lucía, Vera y Nadia, bestiario y briefing.
2. **`hunt`**: arena de persecución para la especie actual.
3. **`result`**: overlay con especie registrada, estrellas, distancia, precisión y crítica.
4. **`summary`**: hoja de contactos con las 3 especies y el total de disparos.

No hay límite de disparos ni “fotogramas”. Los disparos son una estadística.

### Datos (`entities/game/model/data.ts`)

- **Especies**: Ámbar (tímida), Noctiluca (esquiva/rápida), Kroma (camuflada).
  - Cada una define `fleeSpeed`, `alertRadius`, `size`, `wanderSpeed`, paleta, pista y lore.
- **Fotógrafas**: Lucía Marín, Vera Cruz, Nadia Cruz.
  - Cada una modifica `coneMultiplier` (cono de encuadre), `rangeMultiplier` (alcance) y `speedMultiplier` (velocidad).
- **`CHASE`**: velocidad base, rango de captura, ángulo del cono, cooldown y tiempo de susto.
- **`EXPEDITION`**: número de encuentros y metadatos de la expedición.

### Arena (`ChaseArena.tsx`)

- Game loop con `setInterval` a ~33 ms (~30 fps).
- Estado mutable en `useRef` para no re-renderizar la lógica; un `tick` fuerza el render.
- **Joystick** con `PanResponder`: calcula vector normalizado, limita el knob al radio y mueve el avatar.
- **IA del monstruo**:
  - Deambula con un ángulo aleatorio si el avatar está lejos.
  - Si el avatar entra en `alertRadius` (o el monstruo está asustado), huye en dirección opuesta.
  - Rebota en los bordes de la arena.
- **Detección de captura**:
  - Distancia al monstruo ≤ `captureRange × rangeMultiplier`.
  - Ángulo entre la mirada del avatar y el monstruo ≤ mitad del cono (`captureCone × coneMultiplier`).
  - Se calcula con producto punto y `Math.acos`.
- Si el disparo falla: el monstruo se asusta (`startledUntil`) y acelera; aparece “FUERA DE ENCUADRE”.

### Puntuación (`scoring.ts`)

- `closeness = 1 - distancia / alcanceMáximo`.
- 3 estrellas si ≥ 0.6, 2 si ≥ 0.32, 1 si menos.
- `formatDistance` convierte píxeles a metros legibles.
- `formatStars` dibuja `★★★`, `★★☆`, etc.

### Render (`CaptureGame.tsx`)

- **Intro**: hero, selector de fotógrafa, briefing y bestiario.
- **Hunt**: cabecera, especie, progreso, `ChaseArena`, pista y contador de disparos.
- **Result**: overlay con revelado y botón “Siguiente especie”.
- **Summary**: total registrado, estrellas y cita de la fotógrafa.

---

## 16. Comandos útiles

| Objetivo | Comando |
| --- | --- |
| Web en desarrollo | `cd web && npm run dev` |
| Build web | `cd web && npm run build` |
| Preview del build | `cd web && npm run preview` |
| Lint web | `cd web && npm run lint` |
| Móvil en Expo | `cd mobile && npm start` |
| Móvil en navegador | `cd mobile && npm run web` |
| Typecheck móvil | `cd mobile && npm run typecheck` |
| Lint móvil | `cd mobile && npm run lint` |
| Exportar app móvil a web | `cd mobile && npx expo export --platform web` |
| APK local | `cd mobile && npm run build:apk` |
| Deploy Vercel (web) | `cd web && npx vercel@latest --prod` |
| Deploy Vercel (app web opcional) | `cd mobile && npx vercel@latest --prod` |

---

## 17. Checklist final

- [ ] `web/package.json` y `mobile/package.json` con `engines`.
- [ ] `web/vercel.json` presente.
- [ ] `mobile/vercel.json` presente (solo si despliegas la app web).
- [ ] `.gitignore` raíz evita subir `node_modules`, `dist`, `android`, `.tmp`.
- [ ] `web/public/apk/folio-mobile.apk` existe y pesa ~36 MB.
- [ ] `cd web && npm run build` termina sin errores.
- [ ] `cd mobile && npm run typecheck` termina sin errores.
- [ ] Vercel con **Root Directory = `web`**.
- [ ] Rutas `/portfolio`, `/simulator`, `/portal`, `/conceptos` cargan al recargar.
- [ ] `/apk/folio-mobile.apk` descarga el APK correcto.
- [ ] El QR muestra el dominio de Vercel, no la IP local.
- [ ] Instalación y apertura del APK probadas en el teléfono.
