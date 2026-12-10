import { QRCodeSVG } from 'qrcode.react'

const APK_URL = `${typeof window !== 'undefined' ? window.location.origin : ''}/apk/folio-mobile.apk`

const steps = [
  { index: '01', label: 'Escanea el código', note: 'Apunta la cámara al QR.' },
  { index: '02', label: 'Descarga el APK', note: 'Instala la app móvil.' },
  { index: '03', label: 'Retoma el set', note: 'Continúa en locación.' },
]

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path d="M8 2.5v7.5M5 7l3 3 3-3M3 13h10" />
    </svg>
  )
}

export function QrDownloadSection() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--line)] bg-[var(--bg-soft)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 45% 60% at 88% 50%, rgba(245,158,11,.09), transparent 70%), radial-gradient(ellipse 40% 50% at 5% 100%, rgba(245,158,11,.05), transparent 70%)',
        }}
      />

      <div className="container-page relative grid gap-10 py-16 md:py-20 lg:grid-cols-[1.1fr_auto] lg:items-center lg:gap-16">
        <div>
          <p className="section-label">Conexión móvil</p>
          <h2 className="editorial-serif mt-4 max-w-xl text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.03]">
            Lleva Folio a locación.
          </h2>
          <p className="muted mt-4 max-w-xl text-sm leading-relaxed md:text-base">
            Escanea el código QR para descargar el APK de la app móvil en React Native/Expo. La experiencia
            móvil retoma la identidad visual de la web para revisar entregas y capturar en campo.
          </p>

          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {steps.map((step) => (
              <li key={step.index} className="border-t border-[var(--line)] pt-3">
                <span className="tabular font-mono-ui text-[10px] tracking-[.18em] text-[var(--accent)]">
                  {step.index}
                </span>
                <p className="mt-1.5 text-sm font-medium leading-snug text-[var(--text)]">{step.label}</p>
                <p className="text-xs leading-relaxed text-[var(--muted-2)]">{step.note}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a className="btn btn-primary" href="/apk/folio-mobile.apk" download>
              Descargar APK
              <DownloadIcon />
            </a>
            <span className="btn btn-ghost cursor-default">Expo / React Native</span>
          </div>

          <p className="muted mt-4 break-all font-mono-ui text-[10px] tracking-[.04em]">URL: {APK_URL}</p>
        </div>

        <div className="panel relative mx-auto w-full max-w-[280px] rounded-[var(--radius-lg)] p-5 shadow-[var(--shadow-frame)] lg:mx-0">
          <span aria-hidden="true" className="absolute left-3 top-3 h-4 w-4 border-l border-t border-[var(--line-strong)]" />
          <span aria-hidden="true" className="absolute right-3 top-3 h-4 w-4 border-r border-t border-[var(--line-strong)]" />
          <span aria-hidden="true" className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[var(--line-strong)]" />
          <span aria-hidden="true" className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[var(--line-strong)]" />

          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--muted-2)]">
              Folio Mobile
            </span>
            <span className="flex items-center gap-1.5 font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--muted)]">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent)]" />
              v1.0
            </span>
          </div>

          <div className="rounded-[var(--radius-xs)] bg-white p-4">
            <QRCodeSVG value={APK_URL} size={180} bgColor="#ffffff" fgColor="#0a0b0d" level="M" includeMargin />
          </div>

          <p className="mt-4 text-center font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted-2)]">
            Escanea para instalar
          </p>
        </div>
      </div>
    </section>
  )
}
