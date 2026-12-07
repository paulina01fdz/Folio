import { QRCodeSVG } from 'qrcode.react'

const APK_URL = `${typeof window !== 'undefined' ? window.location.origin : ''}/apk/folio-mobile.apk`

export function QrDownloadSection() {
  return (
    <section className="border-y border-[var(--line)] bg-[linear-gradient(180deg,#171310,#12100e)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-[1fr_auto] md:px-8 md:py-20">
        <div>
          <p className="section-label">Conexión móvil</p>
          <h2 className="editorial-serif mt-3 text-4xl leading-tight md:text-5xl">Lleva Folio a locación.</h2>
          <p className="muted mt-4 max-w-2xl text-base leading-relaxed">
            Escanea el código QR para descargar el APK de la app móvil en React Native/Expo. La experiencia móvil retoma la identidad visual de la web para revisar entregas y capturar en campo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn btn-primary" href="/apk/folio-mobile.apk" download>Descargar APK</a>
            <span className="btn cursor-default">Expo / React Native</span>
          </div>
          <p className="muted mt-4 text-xs break-all">URL: {APK_URL}</p>
        </div>
        <div className="panel flex items-center justify-center rounded-3xl p-6">
          <div className="rounded-2xl bg-white p-4">
            <QRCodeSVG value={APK_URL} size={180} bgColor="#ffffff" fgColor="#1a1410" level="M" includeMargin />
          </div>
        </div>
      </div>
    </section>
  )
}
