#!/usr/bin/env bash
# Despliega la web de Folio (sitio + APK del QR) en Vercel.
# Se puede ejecutar desde cualquier carpeta: siempre entra a web/.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT/web"

# Asegurar que el CLI global esté en PATH (nvm).
if ! command -v vercel >/dev/null 2>&1; then
  export PATH="$HOME/.config/nvm/versions/node/v26.14.0/bin:$PATH"
fi

echo "==> Desplegando desde: $(pwd)"
echo "==> Verificando build local..."
npm run build

if ! vercel whoami >/dev/null 2>&1; then
  echo "==> Login en Vercel..."
  vercel login
fi

echo "==> Desplegando a producción..."
vercel --prod

echo
echo "Listo. Abre la URL que imprimió Vercel y comprueba:"
echo "  /portfolio  (recarga con F5)"
echo "  /apk/folio-mobile.apk"
