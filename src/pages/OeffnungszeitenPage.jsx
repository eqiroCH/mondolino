export default function OeffnungszeitenPage() {
  return (
    <div className="page page-text">
      <h2 className="page-title">Öffnungszeiten</h2>

      <div className="two-col">
        <div className="col">
          <div className="block-title">Öffnungszeiten</div>
          <div className="openings">
            <div className="openings-group">
              <div className="openings-name">Mondolino</div>
              <div>Montag bis Donnerstag&nbsp;&nbsp;08.45 – 11.30</div>
              <div>Montag und Donnerstag&nbsp;13.45 – 16.30</div>
              <div>Mittagstisch&nbsp;Montag und Donnerstag&nbsp;11.30 – 13.30</div>
              <div>Freitag auf Anmeldung&nbsp;&nbsp;08.30 – 11.30</div>
            </div>

            <div className="openings-group">
              <div className="openings-name">Auffangzeiten</div>
              <div>08.30 – 09.00 und 13.30 – 14.00</div>
              <div>An den Nachmittagen sind auch Kindergartenkinder willkommen!</div>
            </div>

            <div className="openings-group">
              <div className="openings-name">Piccolo Mondolino</div>
              <div>Montag bis Freitag&nbsp;&nbsp;08.45 – 11.30</div>
              <div>Mittagstisch&nbsp;Montag und Donnerstag&nbsp;11.30 – 13.30</div>
            </div>

            <div className="openings-group">
              <div className="openings-name">Mondolino in der Fischenrüti</div>
              <div>Montag bis Donnerstag&nbsp;&nbsp;08.45 – 11.30</div>
              <div>Mittagstisch&nbsp;Montag und Donnerstag&nbsp;11.30 – 13.30</div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="openings-note">
            <p>
              Der Mittagstisch findet in der Spielgruppe Mondolino in der Fischenrüti statt. Die Kinder der anderen
              Standorte werden von den Betreuerinnen dahin begleitet. Alle drei Standorte sind zu Fuss gut und schnell
              erreichbar.
            </p>
            <p>
              Wir kochen selber und beziehen die Kinder mit ein. Unsere Menus sind frisch und kindgerecht. Wir gehen
              nach Möglichkeit auf vegane und glutenfreie Bedürfnisse ein.
            </p>
          </div>

          <div className="ferienplan">
            <div className="download-item ferienplan-item">
              <div className="download-info">
                <img src="/images/pdf-icon.png" alt="PDF" className="pdf-icon" />
                <div className="pdf-details">
                  <span className="pdf-title">Ferienplan (Platzhalter)</span>
                  <span className="pdf-filename">Ferienplan.pdf</span>
                  <span className="pdf-type">Adobe Acrobat Dokument</span>
                  <span className="pdf-size">[– KB]</span>
                </div>
              </div>
              <button className="download-btn" type="button" disabled>
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

