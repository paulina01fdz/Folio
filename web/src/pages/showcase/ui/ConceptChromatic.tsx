import { useState, type CSSProperties } from 'react'
import { portfolioProfile, portfolioWorks } from '@/entities/portfolio/model/data'

const palettes = [
  { id: 'cobalto', label: 'Cobalto', pulse: '#6984ff', flare: '#f553d4' },
  { id: 'magenta', label: 'Magenta', pulse: '#f553c7', flare: '#6689ff' },
  { id: 'ultravioleta', label: 'Ultravioleta', pulse: '#a47aff', flare: '#ff6a9c' },
]

export default function ConceptChromatic() {
  const [activePalette, setActivePalette] = useState(palettes[0].id)
  const [activeCategory, setActiveCategory] = useState('Todos')
  const palette = palettes.find((item) => item.id === activePalette) ?? palettes[0]
  const categories = ['Todos', ...new Set(portfolioWorks.map((work) => work.category))]
  const visibleWorks =
    activeCategory === 'Todos'
      ? portfolioWorks
      : portfolioWorks.filter((work) => work.category === activeCategory)
  const feature = portfolioWorks.find((work) => work.id === 'nocturna-studio') ?? portfolioWorks[0]
  const chromaticStyle = {
    '--chroma-pulse': palette.pulse,
    '--chroma-flare': palette.flare,
  } as CSSProperties

  return (
    <section className="chromatic" style={chromaticStyle} aria-labelledby="chromatic-title">
      <div className="chromatic-shell">
        <header className="chromatic-header">
          <a className="chromatic-wordmark" href="/portfolio" aria-label="Folio, portafolio">
            folio<span>.</span>
          </a>
          <p className="chromatic-edition">Estudio nocturno <i>—</i> Madrid / 2026</p>
          <nav className="chromatic-nav" aria-label="Navegación del concepto">
            <a href="#series">Series <span aria-hidden="true">↓</span></a>
            <a href="#contacto">Contacto <span aria-hidden="true">↗</span></a>
          </nav>
        </header>

        <section className="chromatic-cover" aria-labelledby="chromatic-title">
          <div className="chromatic-cover-copy">
            <p className="chromatic-kicker"><span /> Luz de estudio / archivo 06</p>
            <h1 id="chromatic-title">La noche<br />tiene <em>otra luz.</em></h1>
            <p className="chromatic-intro">
              Retratos que aparecen cuando el color toma el control. Una investigación sobre piel,
              sombra y geles cruzados.
            </p>
            <div className="chromatic-credit">
              <span className="chromatic-credit-index">01 / 06</span>
              <div>
                <strong>{portfolioProfile.name}</strong>
                <span>{portfolioProfile.role}</span>
              </div>
              <span className="chromatic-credit-star" aria-hidden="true">✳</span>
            </div>
            <a className="chromatic-cta" href="#series">
              Entrar al archivo <span aria-hidden="true">↓</span>
            </a>
          </div>

          <figure className="chromatic-feature">
            <div className="chromatic-feature-image">
              <img
                src={feature.cover}
                alt={feature.alt}
                fetchPriority="high"
                decoding="async"
                width="1800"
                height="1200"
              />
              <span className="chromatic-feature-wash" aria-hidden="true" />
              <span className="chromatic-feature-code" aria-hidden="true">Nº 01</span>
              <span className="chromatic-feature-crosshair" aria-hidden="true">+</span>
            </div>
            <figcaption>
              <span>{feature.title} <i>·</i> {feature.client}</span>
              <span>{feature.location} <i>·</i> {feature.year}</span>
            </figcaption>
          </figure>

          <aside className="chromatic-palette" aria-label="Controles de paleta">
            <div className="chromatic-palette-heading">
              <span>Gel de color</span>
              <span aria-hidden="true">●</span>
            </div>
            <div className="chromatic-palette-options" role="group" aria-label="Elegir paleta">
              {palettes.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={activePalette === option.id}
                  onClick={() => setActivePalette(option.id)}
                  title={`Activar paleta ${option.label}`}
                >
                  <span
                    className="chromatic-swatch"
                    style={{ background: `linear-gradient(135deg, ${option.pulse} 50%, ${option.flare} 50%)` }}
                    aria-hidden="true"
                  />
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
            <p className="chromatic-palette-status" aria-live="polite">
              Luz activa: {palette.label}
            </p>
          </aside>
        </section>

        <section className="chromatic-series" id="series" aria-labelledby="chromatic-series-title">
          <div className="chromatic-section-head">
            <div>
              <p className="chromatic-kicker"><span /> Selección / 2024—26</p>
              <h2 id="chromatic-series-title">Pruebas de luz</h2>
            </div>
            <p className="chromatic-section-note">
              Cada set empieza con una pregunta.<br />La respuesta queda en la película.
            </p>
          </div>

          <div className="chromatic-filters" role="group" aria-label="Filtrar series por categoría">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
            <span className="chromatic-count" aria-live="polite">
              {String(visibleWorks.length).padStart(2, '0')} / {String(portfolioWorks.length).padStart(2, '0')}
            </span>
          </div>

          <div className="chromatic-grid">
            {visibleWorks.map((work, index) => (
              <article className={`chromatic-card chromatic-card-${index % 4}`} key={work.id}>
                <figure>
                  <div className="chromatic-card-image">
                    <img
                      src={work.cover}
                      alt={work.alt}
                      loading="lazy"
                      decoding="async"
                      width="1800"
                      height="1200"
                    />
                    <span className="chromatic-card-number" aria-hidden="true">
                      C / {String(portfolioWorks.indexOf(work) + 1).padStart(2, '0')}
                    </span>
                    <span className="chromatic-card-mark" aria-hidden="true">↗</span>
                  </div>
                  <figcaption>
                    <div className="chromatic-card-title">
                      <span>{work.category} <i>·</i> {work.year}</span>
                      <h3>{work.title}</h3>
                    </div>
                    <span className="chromatic-card-client">{work.client}</span>
                  </figcaption>
                </figure>
                <p className="chromatic-card-description">{work.description}</p>
                <ul className="chromatic-colors" aria-label={`Muestras de color de ${work.title}`}>
                  {work.palette.slice(0, 4).map((color) => (
                    <li key={color} style={{ backgroundColor: color }} title={color} />
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="chromatic-note" id="estudio" aria-labelledby="chromatic-note-title">
          <p className="chromatic-note-label">En el set <span aria-hidden="true">✳</span></p>
          <blockquote id="chromatic-note-title">“{portfolioProfile.quote}”</blockquote>
          <p className="chromatic-note-copy">{portfolioProfile.longBio}</p>
          <div className="chromatic-stats">
            {portfolioProfile.stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="chromatic-footer" id="contacto">
          <div>
            <p className="chromatic-kicker"><span /> ¿Siguiente toma?</p>
            <h2>Hagamos sitio<br /><em>para otra historia.</em></h2>
          </div>
          <a href={`mailto:${portfolioProfile.email}`}>
            {portfolioProfile.email} <span aria-hidden="true">↗</span>
          </a>
          <p className="chromatic-footer-location">
            {portfolioProfile.location}<br />{portfolioProfile.availability}
          </p>
          <a className="chromatic-footer-home" href="/portfolio">Folio / Volver al portafolio ↑</a>
        </footer>
      </div>

      <style>{`
        .chromatic {
          --chroma-bg: #080a16;
          --chroma-surface: #101326;
          --chroma-ink: #f0efff;
          --chroma-muted: #a1a5c1;
          --chroma-line: rgba(195, 199, 255, .18);
          min-height: 100vh;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 82% 13%, color-mix(in srgb, var(--chroma-pulse) 18%, transparent), transparent 34rem),
            radial-gradient(ellipse at 15% 47%, color-mix(in srgb, var(--chroma-flare) 12%, transparent), transparent 38rem),
            var(--chroma-bg);
          color: var(--chroma-ink);
          font-family: "Avenir Next", "Segoe UI", sans-serif;
        }
        .chromatic * { box-sizing: border-box; }
        .chromatic a { color: inherit; text-decoration: none; }
        .chromatic a:focus-visible, .chromatic button:focus-visible {
          outline: 2px solid var(--chroma-pulse); outline-offset: 4px;
        }
        .chromatic-shell { width: min(100% - 72px, 1440px); margin: 0 auto; }
        .chromatic-header {
          display: grid; min-height: 82px; grid-template-columns: 1fr 1fr 1fr;
          align-items: center; border-bottom: 1px solid var(--chroma-line);
        }
        .chromatic-wordmark {
          width: fit-content; font: 700 31px/1 Georgia, "Times New Roman", serif;
          letter-spacing: -.09em;
        }
        .chromatic-wordmark span { color: var(--chroma-pulse); }
        .chromatic-edition, .chromatic-nav, .chromatic-footer-home {
          font-size: 9px; letter-spacing: .18em; text-transform: uppercase;
        }
        .chromatic-edition { margin: 0; color: var(--chroma-muted); text-align: center; }
        .chromatic-edition i, .chromatic-nav span { color: var(--chroma-pulse); font-style: normal; }
        .chromatic-nav { display: flex; justify-content: flex-end; gap: 29px; }
        .chromatic-nav a, .chromatic-footer a { transition: color .18s ease; }
        .chromatic-nav a:hover, .chromatic-footer a:hover { color: var(--chroma-pulse); }
        .chromatic-cover {
          position: relative; display: grid; grid-template-columns: .83fr 1.17fr;
          align-items: center; gap: clamp(35px, 7vw, 105px);
          min-height: 690px; padding: 66px 7% 106px;
        }
        .chromatic-cover-copy { position: relative; z-index: 1; }
        .chromatic-kicker {
          display: flex; align-items: center; gap: 10px; margin: 0;
          color: var(--chroma-muted); font-size: 9px; letter-spacing: .19em; text-transform: uppercase;
        }
        .chromatic-kicker > span {
          display: inline-block; width: 23px; height: 1px; background: var(--chroma-pulse);
          box-shadow: 0 0 12px var(--chroma-pulse);
        }
        .chromatic-cover h1 {
          margin: 30px 0 23px; font: 400 clamp(58px, 7.8vw, 112px)/.84 Georgia, "Times New Roman", serif;
          letter-spacing: -.085em;
        }
        .chromatic-cover h1 em, .chromatic-footer h2 em { color: var(--chroma-pulse); font-weight: 400; }
        .chromatic-intro {
          max-width: 360px; margin: 0; color: #b7b9d1;
          font: 15px/1.75 Georgia, "Times New Roman", serif;
        }
        .chromatic-credit {
          display: flex; align-items: center; gap: 13px; max-width: 350px;
          margin-top: 37px; padding: 17px 0 0; border-top: 1px solid var(--chroma-line);
        }
        .chromatic-credit-index { color: var(--chroma-pulse); font: italic 12px Georgia, serif; }
        .chromatic-credit > div { display: grid; gap: 4px; }
        .chromatic-credit strong { font: 16px Georgia, serif; }
        .chromatic-credit > div span { color: var(--chroma-muted); font-size: 9px; letter-spacing: .09em; }
        .chromatic-credit-star { margin-left: auto; color: var(--chroma-flare); font-size: 22px; }
        .chromatic-cta {
          display: inline-flex; align-items: center; gap: 22px; margin-top: 29px; padding: 12px 0;
          border-bottom: 1px solid var(--chroma-pulse); font-size: 10px;
          letter-spacing: .13em; text-transform: uppercase;
        }
        .chromatic-cta span { color: var(--chroma-pulse); }
        .chromatic-feature { min-width: 0; margin: 0; }
        .chromatic-feature-image {
          position: relative; overflow: hidden; min-height: 440px; aspect-ratio: 1.09;
          border: 1px solid rgba(255,255,255,.22); background: var(--chroma-surface);
          box-shadow: 22px 22px 0 -12px color-mix(in srgb, var(--chroma-flare) 60%, transparent),
            0 25px 90px rgba(0,0,0,.32);
        }
        .chromatic-feature-image::before {
          position: absolute; z-index: 1; inset: 12px; border: 1px solid rgba(255,255,255,.24);
          content: "";
        }
        .chromatic-feature-image img, .chromatic-card-image img {
          display: block; width: 100%; height: 100%; object-fit: cover;
        }
        .chromatic-feature-image img { position: absolute; inset: 0; object-position: center 35%; }
        .chromatic-feature-wash {
          position: absolute; inset: 0;
          background: linear-gradient(118deg, color-mix(in srgb, var(--chroma-pulse) 38%, transparent), transparent 43%, color-mix(in srgb, var(--chroma-flare) 33%, transparent));
          mix-blend-mode: screen; pointer-events: none;
        }
        .chromatic-feature-code {
          position: absolute; z-index: 2; top: 28px; left: 30px; color: white;
          font-size: 9px; letter-spacing: .18em; text-shadow: 0 1px 9px #080a16;
        }
        .chromatic-feature-crosshair {
          position: absolute; z-index: 2; right: 25px; bottom: 23px; color: white;
          font: 22px/1 Georgia, serif; text-shadow: 0 1px 9px #080a16;
        }
        .chromatic-feature figcaption {
          display: flex; justify-content: space-between; gap: 16px; padding-top: 13px;
          color: var(--chroma-muted); font: italic 11px Georgia, serif;
        }
        .chromatic-feature figcaption i, .chromatic-card-title > span i { color: var(--chroma-pulse); font-style: normal; }
        .chromatic-palette {
          position: absolute; right: 0; bottom: 19px; z-index: 3; width: min(490px, 51%);
          padding: 14px 17px 12px; border: 1px solid var(--chroma-line);
          background: rgba(13, 15, 34, .82); backdrop-filter: blur(14px);
        }
        .chromatic-palette-heading {
          display: flex; justify-content: space-between; color: var(--chroma-muted);
          font-size: 8px; letter-spacing: .17em; text-transform: uppercase;
        }
        .chromatic-palette-heading span:last-child { color: var(--chroma-pulse); font-size: 12px; }
        .chromatic-palette-options { display: flex; gap: 18px; margin-top: 12px; }
        .chromatic-palette-options button {
          display: inline-flex; align-items: center; gap: 7px; padding: 0; border: 0;
          background: transparent; color: var(--chroma-muted); cursor: pointer;
          font-size: 9px; transition: color .18s ease;
        }
        .chromatic-palette-options button[aria-pressed="true"] { color: var(--chroma-ink); }
        .chromatic-swatch {
          width: 14px; height: 14px; border: 1px solid rgba(255,255,255,.3); border-radius: 50%;
          box-shadow: 0 0 12px color-mix(in srgb, var(--chroma-pulse) 45%, transparent);
        }
        .chromatic-palette-status { margin: 10px 0 0; color: var(--chroma-pulse); font-size: 8px; letter-spacing: .12em; }
        .chromatic-series { padding: 66px 0 78px; border-top: 1px solid var(--chroma-line); }
        .chromatic-section-head { display: flex; justify-content: space-between; align-items: end; gap: 28px; }
        .chromatic-section-head h2 {
          margin: 13px 0 0; font: 400 clamp(42px, 6vw, 72px)/.95 Georgia, "Times New Roman", serif;
          letter-spacing: -.065em;
        }
        .chromatic-section-note {
          margin: 0 0 5px; color: var(--chroma-muted); text-align: right;
          font: italic 13px/1.6 Georgia, serif;
        }
        .chromatic-filters {
          display: flex; flex-wrap: wrap; align-items: center; gap: 7px;
          margin: 27px 0 30px; padding-bottom: 17px; border-bottom: 1px solid var(--chroma-line);
        }
        .chromatic-filters button {
          padding: 8px 12px; border: 1px solid transparent; border-radius: 999px;
          background: transparent; color: var(--chroma-muted); cursor: pointer;
          font-size: 9px; letter-spacing: .08em; transition: background .18s ease, color .18s ease, border-color .18s ease;
        }
        .chromatic-filters button:hover { border-color: var(--chroma-line); color: var(--chroma-ink); }
        .chromatic-filters button[aria-pressed="true"] {
          border-color: var(--chroma-pulse); background: var(--chroma-pulse); color: #090a17;
        }
        .chromatic-count { margin-left: auto; color: var(--chroma-muted); font-size: 9px; letter-spacing: .14em; }
        .chromatic-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 39px 24px; }
        .chromatic-card { grid-column: span 4; min-width: 0; }
        .chromatic-card-0, .chromatic-card-3 { grid-column: span 7; }
        .chromatic-card-1, .chromatic-card-4 { grid-column: span 5; }
        .chromatic-card figure { margin: 0; }
        .chromatic-card-image {
          position: relative; overflow: hidden; height: clamp(230px, 28vw, 370px);
          background: var(--chroma-surface);
        }
        .chromatic-card-0 .chromatic-card-image, .chromatic-card-3 .chromatic-card-image {
          height: clamp(270px, 36vw, 450px);
        }
        .chromatic-card-image img { filter: saturate(.82); transition: transform .35s ease, filter .35s ease; }
        .chromatic-card:hover .chromatic-card-image img { transform: scale(1.025); filter: saturate(1); }
        .chromatic-card-number {
          position: absolute; top: 12px; left: 12px; padding: 6px 8px;
          background: rgba(8,10,22,.72); color: white; font-size: 8px; letter-spacing: .14em;
        }
        .chromatic-card-mark {
          position: absolute; right: 12px; bottom: 12px; display: grid; place-items: center;
          width: 32px; height: 32px; border: 1px solid rgba(255,255,255,.45);
          border-radius: 50%; color: white; font-size: 13px;
        }
        .chromatic-card figcaption {
          display: flex; justify-content: space-between; gap: 12px; align-items: end;
          padding: 12px 0 0; border-top: 1px solid var(--chroma-line); margin-top: 12px;
        }
        .chromatic-card-title > span {
          color: var(--chroma-muted); font-size: 8px; letter-spacing: .14em; text-transform: uppercase;
        }
        .chromatic-card-title h3 {
          margin: 5px 0 0; font: 400 clamp(20px, 2.4vw, 30px)/1 Georgia, "Times New Roman", serif;
          letter-spacing: -.045em;
        }
        .chromatic-card-client { padding-bottom: 2px; color: var(--chroma-muted); font-size: 9px; text-align: right; }
        .chromatic-card-description { max-width: 620px; margin: 11px 0 10px; color: #b0b3ce; font-size: 11px; line-height: 1.65; }
        .chromatic-colors { display: flex; gap: 4px; margin: 0; padding: 0; list-style: none; }
        .chromatic-colors li { width: 14px; height: 14px; border: 1px solid rgba(255,255,255,.22); border-radius: 50%; }
        .chromatic-note {
          display: grid; grid-template-columns: .65fr 1.35fr 1fr; gap: 25px 46px;
          align-items: start; padding: 44px 0 48px; border-top: 1px solid var(--chroma-line);
          border-bottom: 1px solid var(--chroma-line);
        }
        .chromatic-note-label { margin: 3px 0 0; color: var(--chroma-pulse); font-size: 9px; letter-spacing: .18em; text-transform: uppercase; }
        .chromatic-note-label span { padding-left: 5px; color: var(--chroma-flare); }
        .chromatic-note blockquote {
          grid-row: span 2; margin: -7px 0 0; font: italic clamp(23px, 3.2vw, 39px)/1.23 Georgia, serif;
          letter-spacing: -.025em;
        }
        .chromatic-note-copy { margin: 0; color: var(--chroma-muted); font-size: 11px; line-height: 1.8; }
        .chromatic-stats { display: flex; gap: 24px; }
        .chromatic-stats div { display: grid; gap: 5px; }
        .chromatic-stats strong { color: var(--chroma-ink); font: 25px/1 Georgia, serif; }
        .chromatic-stats span { color: var(--chroma-muted); font-size: 8px; letter-spacing: .1em; text-transform: uppercase; }
        .chromatic-footer {
          display: grid; grid-template-columns: 1.25fr auto; align-items: end; gap: 24px 40px;
          padding: 68px 7% 24px;
        }
        .chromatic-footer h2 {
          margin: 16px 0 0; font: 400 clamp(42px, 6vw, 75px)/.9 Georgia, "Times New Roman", serif;
          letter-spacing: -.07em;
        }
        .chromatic-footer > a:not(.chromatic-footer-home) {
          justify-self: end; padding: 0 0 9px; border-bottom: 1px solid var(--chroma-pulse);
          font: 14px Georgia, serif;
        }
        .chromatic-footer > a:not(.chromatic-footer-home) span { color: var(--chroma-pulse); padding-left: 8px; }
        .chromatic-footer-location { justify-self: end; margin: 0; color: var(--chroma-muted); font-size: 8px; line-height: 1.8; letter-spacing: .11em; text-align: right; text-transform: uppercase; }
        .chromatic-footer-home { grid-column: 1 / -1; justify-self: end; color: var(--chroma-muted); }
        @media (max-width: 800px) {
          .chromatic-shell { width: min(100% - 40px, 650px); }
          .chromatic-header { min-height: 70px; grid-template-columns: 1fr auto; }
          .chromatic-edition { display: none; }
          .chromatic-cover { grid-template-columns: 1fr; gap: 35px; min-height: 0; padding: 53px 3% 118px; }
          .chromatic-cover h1 { font-size: clamp(67px, 13vw, 98px); }
          .chromatic-intro { max-width: 440px; }
          .chromatic-feature { width: min(100% - 8px, 560px); justify-self: center; }
          .chromatic-feature-image { min-height: 350px; aspect-ratio: 1.15; }
          .chromatic-palette { right: 0; bottom: 23px; width: min(100%, 490px); }
          .chromatic-series { padding: 50px 0 60px; }
          .chromatic-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 30px 17px; }
          .chromatic-card, .chromatic-card-1, .chromatic-card-4 { grid-column: span 3; }
          .chromatic-card-0, .chromatic-card-3 { grid-column: span 6; }
          .chromatic-card-image { height: clamp(210px, 42vw, 310px); }
          .chromatic-card-0 .chromatic-card-image, .chromatic-card-3 .chromatic-card-image { height: clamp(260px, 60vw, 390px); }
          .chromatic-note { grid-template-columns: 1fr 1.8fr; gap: 22px 30px; }
          .chromatic-note blockquote { grid-row: span 1; }
          .chromatic-note-copy { grid-column: 2; }
          .chromatic-stats { grid-column: 2; }
          .chromatic-footer { padding: 54px 3% 22px; }
        }
        @media (max-width: 520px) {
          .chromatic-shell { width: calc(100% - 30px); }
          .chromatic-wordmark { font-size: 28px; }
          .chromatic-nav { gap: 17px; font-size: 8px; }
          .chromatic-cover { padding: 43px 1% 123px; }
          .chromatic-cover h1 { font-size: clamp(59px, 15vw, 79px); }
          .chromatic-feature-image { min-height: 300px; aspect-ratio: .95; }
          .chromatic-feature figcaption { flex-direction: column; gap: 5px; font-size: 10px; }
          .chromatic-palette { padding: 12px; }
          .chromatic-palette-options { justify-content: space-between; gap: 7px; }
          .chromatic-palette-options button { gap: 5px; font-size: 8px; }
          .chromatic-section-head { align-items: start; flex-direction: column; gap: 13px; }
          .chromatic-section-note { text-align: left; }
          .chromatic-filters { gap: 3px; margin: 20px 0 22px; }
          .chromatic-filters button { padding: 7px 8px; font-size: 8px; }
          .chromatic-count { font-size: 8px; }
          .chromatic-grid { grid-template-columns: 1fr; gap: 28px; }
          .chromatic-card, .chromatic-card-0, .chromatic-card-1, .chromatic-card-3, .chromatic-card-4 { grid-column: auto; }
          .chromatic-card-image, .chromatic-card-0 .chromatic-card-image, .chromatic-card-3 .chromatic-card-image {
            height: clamp(260px, 78vw, 390px);
          }
          .chromatic-card-title h3 { font-size: 25px; }
          .chromatic-note { grid-template-columns: 1fr; gap: 19px; padding: 31px 0 35px; }
          .chromatic-note-copy, .chromatic-stats { grid-column: auto; }
          .chromatic-note blockquote { margin-top: 0; font-size: 27px; }
          .chromatic-stats { justify-content: space-between; }
          .chromatic-footer { grid-template-columns: 1fr; gap: 24px; padding: 48px 1% 20px; }
          .chromatic-footer > a:not(.chromatic-footer-home), .chromatic-footer-location, .chromatic-footer-home {
            justify-self: start; text-align: left;
          }
          .chromatic-footer-home { grid-column: auto; }
        }
        @media (prefers-reduced-motion: reduce) {
          .chromatic *, .chromatic *::before, .chromatic *::after {
            scroll-behavior: auto !important; transition-duration: .01ms !important;
          }
        }
      `}</style>
    </section>
  )
}
