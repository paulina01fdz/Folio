import { portfolioProfile, portfolioWorks } from '@/entities/portfolio/model/data'

export default function ConceptAtlas() {
  return (
    <section className="atlas" aria-label={`Archivo editorial de ${portfolioProfile.name}`}>
      <div className="atlas-shell">
        <header className="atlas-masthead">
          <a className="atlas-wordmark" href="/" aria-label="Folio, inicio">
            folio<span>.</span>
          </a>
          <p className="atlas-edition">Cuaderno visual <span>—</span> 2026</p>
          <nav className="atlas-nav" aria-label="Navegación principal">
            <a href="/portfolio#trabajos">Archivo</a>
            <a href="/portal">Estudio</a>
          </nav>
        </header>

        <section className="atlas-cover" aria-labelledby="atlas-title">
          <div className="atlas-cover-copy">
            <p className="atlas-eyebrow"><span className="atlas-rule" /> Fotografía con intención</p>
            <h1 id="atlas-title">La luz deja<br /><em>su huella.</em></h1>
            <p className="atlas-intro">{portfolioProfile.bio}</p>
            <div className="atlas-byline">
              <img src={portfolioProfile.portrait} alt={`Retrato de ${portfolioProfile.name}`} />
              <div>
                <strong>{portfolioProfile.name}</strong>
                <span>{portfolioProfile.role}</span>
              </div>
              <span className="atlas-byline-mark" aria-hidden="true">✳</span>
            </div>
          </div>

          <figure className="atlas-cover-image">
            <img
              src={portfolioWorks[0].cover}
              alt={`${portfolioWorks[0].title}, fotografía editorial para ${portfolioWorks[0].client}`}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>
              <span>Placa 01</span>
              <span>{portfolioWorks[0].title} · {portfolioWorks[0].year}</span>
            </figcaption>
            <span className="atlas-image-stamp" aria-hidden="true">F / 01</span>
          </figure>

          <div className="atlas-cover-index" aria-hidden="true">
            <span>Madrid</span><span>40°25′ N</span><span>03°42′ O</span>
          </div>
        </section>

        <section className="atlas-contact" id="archivo" aria-labelledby="atlas-contact-title">
          <div className="atlas-section-head">
            <div>
              <p className="atlas-eyebrow">Cuaderno de campo <span>·</span> 01—06</p>
              <h2 id="atlas-contact-title">Hoja de contacto</h2>
            </div>
            <p>Una selección de luz, materia<br />y momentos encontrados.</p>
          </div>

          <div className="atlas-grid">
            {portfolioWorks.map((work, index) => (
              <figure className={`atlas-frame atlas-frame-${index + 1}`} key={work.id}>
                <a href="/portfolio#trabajos" aria-label={`Ver ${work.title} en el archivo`}>
                  <img
                    src={work.cover}
                    alt={`${work.title}, ${work.category.toLowerCase()} para ${work.client}`}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <figcaption>
                  <span className="atlas-frame-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="atlas-frame-caption">
                    <strong>{work.title}</strong>
                    <span>{work.client} <i>·</i> {work.year}</span>
                  </span>
                  <span className="atlas-frame-category">{work.category}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <a className="atlas-archive-link" href="/portfolio#trabajos">
            Abrir archivo completo <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="atlas-note" aria-labelledby="atlas-note-title">
          <p className="atlas-note-label">Una nota al margen <span>✳</span></p>
          <div>
            <h2 id="atlas-note-title">“{portfolioProfile.quote}”</h2>
            <p>{portfolioProfile.longBio}</p>
          </div>
          <a href="/simulator">Entrar al estudio <span aria-hidden="true">→</span></a>
        </section>

        <footer className="atlas-footer">
          <a className="atlas-wordmark" href="/" aria-label="Folio, inicio">folio<span>.</span></a>
          <p>{portfolioProfile.location} <span>·</span> {portfolioProfile.availability}</p>
          <a href="/portal">Siguiente: el estudio <span aria-hidden="true">↗</span></a>
        </footer>
      </div>

      <style>{`
        .atlas {
          --atlas-paper: #f2ecdf;
          --atlas-ink: #292720;
          --atlas-muted: #716b5e;
          --atlas-line: #c9c0ae;
          --atlas-red: #a64c38;
          min-height: 100vh;
          background: var(--atlas-paper);
          color: var(--atlas-ink);
          font-family: "Avenir Next", "Segoe UI", sans-serif;
        }
        .atlas * { box-sizing: border-box; }
        .atlas a { color: inherit; text-decoration: none; }
        .atlas a:focus-visible { outline: 2px solid var(--atlas-red); outline-offset: 4px; }
        .atlas-shell { width: min(100% - 64px, 1440px); margin: 0 auto; }
        .atlas-masthead {
          min-height: 86px; display: grid; grid-template-columns: 1fr 1fr 1fr;
          align-items: center; border-bottom: 1px solid var(--atlas-line);
        }
        .atlas-wordmark {
          width: fit-content; font: 700 31px/1 Georgia, "Times New Roman", serif;
          letter-spacing: -.09em;
        }
        .atlas-wordmark span { color: var(--atlas-red); }
        .atlas-edition {
          margin: 0; color: var(--atlas-muted); text-align: center;
          font-size: 10px; letter-spacing: .18em; text-transform: uppercase;
        }
        .atlas-edition span { color: var(--atlas-red); padding: 0 6px; }
        .atlas-nav { display: flex; justify-content: flex-end; gap: 30px; }
        .atlas-nav a, .atlas-footer > a:last-child {
          font-size: 10px; letter-spacing: .15em; text-transform: uppercase;
        }
        .atlas-nav a:hover, .atlas-footer a:hover, .atlas-archive-link:hover { color: var(--atlas-red); }
        .atlas-cover {
          position: relative; display: grid; grid-template-columns: .9fr 1.1fr;
          gap: clamp(36px, 8vw, 130px); align-items: center;
          min-height: 670px; padding: 64px 8% 82px;
        }
        .atlas-cover-copy { position: relative; z-index: 1; }
        .atlas-eyebrow, .atlas-note-label {
          display: flex; align-items: center; gap: 11px; margin: 0;
          color: var(--atlas-muted); font-size: 10px; letter-spacing: .18em; text-transform: uppercase;
        }
        .atlas-rule { display: inline-block; width: 27px; height: 1px; background: var(--atlas-red); }
        .atlas-cover h1 {
          margin: 27px 0 23px; font: 400 clamp(58px, 7.4vw, 112px)/.87 Georgia, "Times New Roman", serif;
          letter-spacing: -.075em;
        }
        .atlas-cover h1 em { color: var(--atlas-red); font-weight: 400; }
        .atlas-intro {
          max-width: 360px; margin: 0; color: #5f5a50;
          font: 15px/1.8 Georgia, "Times New Roman", serif;
        }
        .atlas-byline {
          display: flex; align-items: center; gap: 13px; max-width: 330px;
          margin-top: 40px; padding-top: 18px; border-top: 1px solid var(--atlas-line);
        }
        .atlas-byline img {
          width: 42px; height: 42px; border-radius: 50%; object-fit: cover; filter: saturate(.72);
        }
        .atlas-byline div { display: grid; gap: 4px; }
        .atlas-byline strong { font: 16px Georgia, "Times New Roman", serif; }
        .atlas-byline div span { color: var(--atlas-muted); font-size: 10px; letter-spacing: .08em; }
        .atlas-byline-mark { margin-left: auto; color: var(--atlas-red); font-size: 23px; }
        .atlas-cover-image { position: relative; margin: 0; padding: 13px 13px 48px; background: #e8e0d1; transform: rotate(1.5deg); }
        .atlas-cover-image::before {
          position: absolute; z-index: 2; top: -9px; left: 38%; width: 100px; height: 22px;
          background: rgba(195, 176, 142, .56); content: ""; transform: rotate(-4deg);
        }
        .atlas-cover-image img { display: block; width: 100%; height: clamp(370px, 44vw, 560px); object-fit: cover; }
        .atlas-cover-image figcaption {
          display: flex; justify-content: space-between; gap: 16px; padding-top: 14px;
          color: var(--atlas-muted); font: italic 12px Georgia, "Times New Roman", serif;
        }
        .atlas-cover-image figcaption span:first-child { color: var(--atlas-red); font-style: normal; }
        .atlas-image-stamp {
          position: absolute; right: -24px; bottom: 80px; display: grid; place-items: center;
          width: 58px; height: 58px; border: 1px solid var(--atlas-red); border-radius: 50%;
          color: var(--atlas-red); font: 11px Georgia, "Times New Roman", serif; transform: rotate(10deg);
        }
        .atlas-cover-index {
          position: absolute; right: 0; bottom: 29px; display: flex; gap: 17px;
          color: var(--atlas-muted); font-size: 9px; letter-spacing: .14em; text-transform: uppercase;
        }
        .atlas-contact { padding: 65px 0 76px; border-top: 1px solid var(--atlas-line); }
        .atlas-section-head {
          display: flex; justify-content: space-between; align-items: end; gap: 24px; margin-bottom: 34px;
        }
        .atlas-section-head .atlas-eyebrow { color: var(--atlas-red); }
        .atlas-section-head h2 {
          margin: 12px 0 0; font: 400 clamp(38px, 5vw, 62px)/1 Georgia, "Times New Roman", serif;
          letter-spacing: -.055em;
        }
        .atlas-section-head > p {
          margin: 0 0 4px; color: var(--atlas-muted);
          font: italic 14px/1.6 Georgia, "Times New Roman", serif; text-align: right;
        }
        .atlas-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 30px 20px; }
        .atlas-frame { min-width: 0; margin: 0; }
        .atlas-frame a { display: block; padding: 7px; background: #e6dece; }
        .atlas-frame img {
          display: block; width: 100%; height: clamp(180px, 22vw, 285px);
          object-fit: cover; filter: saturate(.78) contrast(.96); transition: filter .2s ease;
        }
        .atlas-frame a:hover img { filter: saturate(1) contrast(1); }
        .atlas-frame-1, .atlas-frame-4 { grid-column: span 2; }
        .atlas-frame-1 img, .atlas-frame-4 img { height: clamp(240px, 31vw, 390px); }
        .atlas-frame-2 img { object-position: center 30%; }
        .atlas-frame figcaption {
          display: flex; align-items: flex-start; gap: 10px; padding: 10px 1px 0;
        }
        .atlas-frame-number { color: var(--atlas-red); font: italic 13px Georgia, "Times New Roman", serif; }
        .atlas-frame-caption { display: grid; flex: 1; gap: 4px; min-width: 0; }
        .atlas-frame-caption strong { overflow: hidden; font: 17px Georgia, "Times New Roman", serif; text-overflow: ellipsis; white-space: nowrap; }
        .atlas-frame-caption > span { color: var(--atlas-muted); font-size: 9px; letter-spacing: .08em; text-transform: uppercase; }
        .atlas-frame-caption i { color: var(--atlas-red); font-style: normal; }
        .atlas-frame-category { padding-top: 3px; color: var(--atlas-muted); font-size: 9px; }
        .atlas-archive-link {
          display: flex; width: fit-content; align-items: center; gap: 14px;
          margin: 38px auto 0; padding-bottom: 5px; border-bottom: 1px solid var(--atlas-red);
          font: italic 17px Georgia, "Times New Roman", serif; transition: color .2s ease;
        }
        .atlas-archive-link span { color: var(--atlas-red); font: 14px sans-serif; }
        .atlas-note {
          display: grid; grid-template-columns: .7fr 1.5fr .7fr; align-items: start; gap: 38px;
          padding: 43px 0 48px; border-top: 1px solid var(--atlas-line); border-bottom: 1px solid var(--atlas-line);
        }
        .atlas-note-label { color: var(--atlas-red); }
        .atlas-note-label span { font-size: 14px; }
        .atlas-note h2 {
          max-width: 690px; margin: -5px 0 18px; font: italic 29px/1.25 Georgia, "Times New Roman", serif;
          letter-spacing: -.025em;
        }
        .atlas-note > div > p { max-width: 650px; margin: 0; color: var(--atlas-muted); font-size: 12px; line-height: 1.8; }
        .atlas-note > a {
          justify-self: end; margin-top: 5px; padding-bottom: 7px; border-bottom: 1px solid var(--atlas-red);
          font-size: 10px; letter-spacing: .13em; text-transform: uppercase; white-space: nowrap;
        }
        .atlas-note > a span { color: var(--atlas-red); padding-left: 7px; }
        .atlas-footer {
          display: flex; min-height: 86px; justify-content: space-between; align-items: center; gap: 20px;
        }
        .atlas-footer .atlas-wordmark { font-size: 25px; }
        .atlas-footer p { margin: 0; color: var(--atlas-muted); font-size: 9px; letter-spacing: .11em; text-transform: uppercase; }
        .atlas-footer p span { color: var(--atlas-red); padding: 0 5px; }
        .atlas-footer > a:last-child { white-space: nowrap; }
        @media (max-width: 760px) {
          .atlas-shell { width: min(100% - 36px, 600px); }
          .atlas-masthead { min-height: 72px; grid-template-columns: auto 1fr; }
          .atlas-edition { display: none; }
          .atlas-nav { gap: 19px; }
          .atlas-cover { grid-template-columns: 1fr; gap: 34px; min-height: 0; padding: 57px 3% 70px; }
          .atlas-cover h1 { font-size: clamp(62px, 15vw, 94px); }
          .atlas-intro { max-width: 440px; font-size: 14px; }
          .atlas-byline { margin-top: 27px; }
          .atlas-cover-image { width: min(100% - 12px, 480px); justify-self: center; }
          .atlas-cover-image img { height: clamp(340px, 88vw, 500px); }
          .atlas-cover-index { right: 0; bottom: 24px; }
          .atlas-contact { padding: 50px 0 58px; }
          .atlas-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 13px; }
          .atlas-frame-1, .atlas-frame-4 { grid-column: span 2; }
          .atlas-frame img { height: clamp(170px, 49vw, 260px); }
          .atlas-frame-1 img, .atlas-frame-4 img { height: clamp(240px, 68vw, 380px); }
          .atlas-frame-caption strong { font-size: 15px; }
          .atlas-frame-category { display: none; }
          .atlas-note { grid-template-columns: 1fr; gap: 22px; padding: 31px 0 34px; }
          .atlas-note h2 { font-size: 26px; }
          .atlas-note > a { justify-self: start; }
        }
        @media (max-width: 420px) {
          .atlas-shell { width: calc(100% - 28px); }
          .atlas-wordmark { font-size: 28px; }
          .atlas-nav { gap: 13px; }
          .atlas-nav a { font-size: 9px; letter-spacing: .11em; }
          .atlas-section-head { align-items: start; flex-direction: column; gap: 12px; }
          .atlas-section-head > p { text-align: left; }
          .atlas-footer { align-items: flex-start; flex-wrap: wrap; padding: 20px 0; }
          .atlas-footer p { order: 1; width: 100%; }
          .atlas-footer > a:last-child { font-size: 9px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .atlas *, .atlas *::before, .atlas *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; }
        }
      `}</style>
    </section>
  )
}
