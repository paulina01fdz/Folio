#!/usr/bin/env bash
# Genera un APK release de Folio y lo deja listo para el QR de la web.
set -euo pipefail

cd "$(dirname "$0")/.."

: "${JAVA_HOME:?Define JAVA_HOME apuntando a un JDK 17 o 21}"
: "${ANDROID_HOME:?Define ANDROID_HOME apuntando al Android SDK}"

npx expo prebuild --platform android --no-install

cd android
./gradlew :app:assembleRelease \
  -PreactNativeArchitectures=arm64-v8a \
  -Pandroid.enableMinifyInReleaseBuilds=false

APK="app/build/outputs/apk/release/app-release.apk"
if [[ ! -f "$APK" ]]; then
  echo "No se generó el APK esperado en $APK" >&2
  exit 1
fi

mkdir -p ../../web/public/apk
cp "$APK" ../../web/public/apk/folio-mobile.apk

echo "APK listo: web/public/apk/folio-mobile.apk"
