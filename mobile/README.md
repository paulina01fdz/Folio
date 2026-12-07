# Folio Mobile — Fase 2

Aplicación móvil del e-work **Folio**, construida con **React Native + Expo Router** y la misma identidad visual de la web (fondo oscuro, tipografía serif editorial y acentos arena).

## Qué incluye

- **Portafolio**: presentación de la fotógrafa, estadísticas, retrato, servicios, clientes y carrusel horizontal de trabajos con ficha de proyecto.
- **Proyectos**: sets activos con paleta, esquema de luces key/fill/rim, plan de sesión y acceso a la revisión.
- **Revisión**: selección de fotos por proyecto, rating y resumen de entrega simulado para el cliente.
- **Captura**: minijuego de persecución top-down; mueve a la fotógrafa con un joystick, acorrala a cada especie y dispara cuando esté dentro del encuadre. Incluye bestiario y resumen de expedición.

## Stack

- Expo SDK 58 / React Native 0.88 / React 19
- Expo Router (`src/app`)
- `expo-image` y `expo-linear-gradient`
- TypeScript estricto
- Arquitectura Feature-Sliced Design

## Estructura

```text
src/
  app/                 # rutas Expo Router + layout de tabs
    (tabs)/            # portafolio, proyectos, revisión, captura
    work/[id].tsx      # ficha de trabajo del portafolio
    project/[id].tsx   # detalle de proyecto y esquema de luz
  entities/            # portfolio y project (datos mock + tipos)
  features/            # portfolio-carousel
  widgets/             # portfolio-header, portfolio-about
  shared/              # theme, ui
```

## Comandos

```bash
npm install
npm start          # Expo Dev Server
npm run android    # abrir en emulador/dispositivo Android
npm run ios        # requiere macOS
npm run web        # preview en navegador
npm run typecheck
```

## Generar el APK

El proyecto está listo para compilar con **EAS Build** o de forma local.

### Opción A — EAS Build (recomendada)

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

El perfil `preview` está definido en `eas.json` y genera un APK instalable. Al terminar, descarga el archivo y cópialo a:

```text
../web/public/apk/folio-mobile.apk
```

El QR de la web apunta a `/apk/folio-mobile.apk`.

### Opción B — Build local

Requiere JDK 17/21, Android SDK y `ANDROID_HOME` configurado.

```bash
export JAVA_HOME=/ruta/al/jdk-21
export ANDROID_HOME=$HOME/Android/Sdk
npm run build:apk
```

El script `scripts/build-apk.sh` hace el prebuild, compila solo `arm64-v8a` y copia el resultado directamente a `../web/public/apk/folio-mobile.apk`, que es la ruta que usa el QR.

Para compilar manualmente:

```bash
npx expo prebuild --platform android
cd android
./gradlew :app:assembleRelease
```

El APK queda en `android/app/build/outputs/apk/release/app-release.apk`.

> El bundle Android también se puede validar sin SDK con `npx expo export --platform android`.

## Datos

Todo es mock y vive en `src/entities`. No hay backend ni base de datos. La selección de fotos se mantiene en memoria durante la sesión.
