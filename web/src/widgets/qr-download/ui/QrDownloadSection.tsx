import { QRCodeSVG } from 'qrcode.react'
import { Reveal } from '@/shared/ui/Reveal'

const APK_URL = `${typeof window !== 'undefined' ? window.location.origin : ''}/apk/folio-mobile.apk`

const steps = [
  { index: '01', label: 'Escanea el código', note: 'Apunta la cámara al QR desde campo.' },
  { index: '02', label: 'Instala Folio App', note: 'Descarga directa del APK en Expo / RN.' },
  { index: '03', label: 'Activa Shutter Quest', note: 'Captura retos, revisa luz y entrega en vivo.' },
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
    <section
      id="folio-app"
      aria-labelledby="folio-app-title"
      className="relative scroll-mt-20 overflow-hidden border-t border-[var(--line)] bg-[var(--bg-soft)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 46% 62% at 88% 48%, rgba(92,225,230,0.1), transparent 72%), radial-gradient(ellipse 45% 58% at 10% 88%, rgba(255,180,105,0.12), transparent 70%)',
        }}
      />

      <div className="container-page relative grid gap-10 py-16 md:py-24 lg:grid-cols-[1.15fr_auto] lg:items-center lg:gap-16">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <p className="section-label">Folio App · Shutter Quest</p>
            <span className="rounded-full border border-[var(--line-cyan)] bg-[var(--cyan-soft)] px-2.5 py-1 font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--accent-cyan)]">
              Expo / React Native
            </span>
          </div>

          <h2 id="folio-app-title" className="editorial-h2 mt-4 max-w-2xl">
            Lleva el estudio a locación con{' '}
            <span className="text-[var(--accent)]">Shutter Quest</span>.
          </h2>
          <p className="muted mt-4 max-w-2xl text-sm leading-relaxed md:text-base">
            Escanea el código QR para instalar el APK de Folio Mobile. Retoma tus esquemas 3200K/5600K en
            campo, completa retos fotográficos en Shutter Quest y valida selecciones con tu cliente al instante.
          </p>

          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.index}
                className="panel rounded-[var(--radius-md)] p-4 transition-colors duration-200 hover:border-[var(--line-accent)]"
              >
                <div className="flex items-center justify-between">
                  <span className="tabular font-mono-ui text-[10px] tracking-[.18em] text-[var(--accent)]">
                    {step.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      index === 2 ? 'bg-[var(--accent-cyan)]' : 'bg-[var(--accent-warm)]'
                    }`}
                  />
                </div>
                <p className="mt-2.5 text-sm font-medium leading-snug text-[var(--text)]">{step.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{step.note}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a className="btn btn-primary" href="/apk/folio-mobile.apk" download>
              Descargar APK móvil
              <DownloadIcon />
            </a>
            <span className="btn btn-gradient-border cursor-default">
              Modo campo · Shutter Quest v1.0
            </span>
          </div>

          <p className="muted mt-4 break-all font-mono-ui text-[10px] tracking-[.04em]">
            ENDP // {APK_URL}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <div className="panel relative mx-auto w-full max-w-[310px] rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-frame)] lg:mx-0">
            <span aria-hidden="true" className="absolute left-3 top-3 h-4 w-4 border-l border-t border-[var(--line-accent)]" />
            <span aria-hidden="true" className="absolute right-3 top-3 h-4 w-4 border-r border-t border-[var(--line-cyan)]" />
            <span aria-hidden="true" className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[var(--line-strong)]" />
            <span aria-hidden="true" className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[var(--line-strong)]" />

            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-mono-ui text-[9px] uppercase tracking-[.18em] text-[var(--text-soft)]">
                Folio Mobile · APK
              </span>
              <span className="flex items-center gap-1.5 font-mono-ui text-[9px] uppercase tracking-[.14em] text-[var(--accent-cyan)]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" />
                v1.0
              </span>
            </div>

            <div className="rounded-[var(--radius-sm)] bg-[#F4EDE8] p-4 shadow-inner">
              <QRCodeSVG
                value={APK_URL}
                size={204}
                bgColor="#F4EDE8"
                fgColor="#140F0D"
                level="M"
                includeMargin
                className="h-auto w-full"
              />
            </div>

            <div className="mt-4 flex items-center justify-between font-mono-ui text-[9px] uppercase tracking-[.16em] text-[var(--muted)]">
              <span>Escanea para instalar</span>
              <span className="text-[var(--accent)]">Android APK</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
