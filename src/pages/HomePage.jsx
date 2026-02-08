export default function HomePage() {
  return (
    <div className="page page-home">
      <section className="subtitle-section">
        <h2>Das Kind im Zentrum</h2>
      </section>

      <section className="angebot-section">
        <p className="bold">Unser Angebot:</p>
        <p>eigener Spielplatz</p>
        <p>Wald Tage und naturnahe Erfahrungen</p>
        <p>Interkulturelle Arbeit</p>
        <p>Frühe Sprachbildung</p>
        <p>Inklusion</p>
        <p>Generationsübergreifende Anlässe</p>
        <p>Themenorientiertes Arbeiten</p>
        <p>Spielgruppe Zahnfreundlich</p>
        <p>Bibliothek</p>

        <br />

        <p className="bold">Räume für Kinder:</p>
        <p>
          Infos{' '}
          <a href="https://www.fischenrueti.ch" target="_blank" rel="noopener noreferrer">
            www.fischenrueti.ch
          </a>
        </p>
        <p>Kinder Malatelier</p>
        <p>Eltern-Kind Treff</p>
        <p>Mittagstisch</p>
        <p>Musik together</p>
        <p>FerienSpass</p>
      </section>

      <section className="downloads-section">
        <div className="download-item">
          <div className="download-info">
            <img src="/images/pdf-icon.png" alt="PDF" className="pdf-icon" />
            <div className="pdf-details">
              <span className="pdf-title">Herbstferienangebote</span>
              <span className="pdf-filename">Herbstferienangebote 2025.pdf</span>
              <span className="pdf-type">Adobe Acrobat Dokument</span>
              <span className="pdf-size">[117.4 KB]</span>
            </div>
          </div>
          <a
            href="https://www.spielgruppemondolino.ch/app/download/11613838973/Herbstferienangebote+2025.pdf"
            className="download-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download
          </a>
        </div>

        <div className="download-item">
          <div className="download-info">
            <img src="/images/pdf-icon.png" alt="PDF" className="pdf-icon" />
            <div className="pdf-details">
              <span className="pdf-title">Halloween</span>
              <span className="pdf-filename">Halloween.pdf</span>
              <span className="pdf-type">Adobe Acrobat Dokument</span>
              <span className="pdf-size">[70.7 KB]</span>
            </div>
          </div>
          <a
            href="https://www.spielgruppemondolino.ch/app/download/11613839073/Halloween.pdf"
            className="download-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download
          </a>
        </div>

        <div className="download-item">
          <div className="download-info">
            <img src="/images/pdf-icon.png" alt="PDF" className="pdf-icon" />
            <div className="pdf-details">
              <span className="pdf-title">Grittibänz</span>
              <span className="pdf-filename">Grittibänz.pdf</span>
              <span className="pdf-type">Adobe Acrobat Dokument</span>
              <span className="pdf-size">[52.4 KB]</span>
            </div>
          </div>
          <a
            href="https://www.spielgruppemondolino.ch/app/download/11613839173/Grittib%C3%A4nz.pdf"
            className="download-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download
          </a>
        </div>
      </section>

      <section className="image-section">
        <img src="/images/painting.jpg" alt="Kinder beim Malen" className="main-image" />
      </section>

      <h2 className="section-title">Mondolino</h2>
      <div className="room-gallery">
        <a href="/images/mondolino-room1.jpg" target="_blank" rel="noopener noreferrer">
          <img src="/images/mondolino-room1.jpg" alt="Mondolino Raum 1" />
        </a>
        <a href="/images/mondolino-room2.jpg" target="_blank" rel="noopener noreferrer">
          <img src="/images/mondolino-room2.jpg" alt="Mondolino Raum 2" />
        </a>
        <a href="/images/mondolino-room3.jpg" target="_blank" rel="noopener noreferrer">
          <img src="/images/mondolino-room3.jpg" alt="Mondolino Raum 3" />
        </a>
      </div>

      <h2 className="section-title">Piccolo Mondolino</h2>
      <div className="piccolo-building">
        <img src="/images/piccolo-building.jpg" alt="Piccolo Mondolino Gebäude" />
      </div>
      <div className="room-gallery piccolo">
        <a href="/images/piccolo-room1.jpg" target="_blank" rel="noopener noreferrer">
          <img src="/images/piccolo-room1.jpg" alt="Piccolo Mondolino Raum 1" />
        </a>
        <a href="/images/piccolo-room2.jpg" target="_blank" rel="noopener noreferrer">
          <img src="/images/piccolo-room2.jpg" alt="Piccolo Mondolino Raum 2" />
        </a>
        <a href="/images/piccolo-room3.jpg" target="_blank" rel="noopener noreferrer">
          <img src="/images/piccolo-room3.jpg" alt="Piccolo Mondolino Raum 3" />
        </a>
        <a href="/images/piccolo-room4.jpg" target="_blank" rel="noopener noreferrer">
          <img src="/images/piccolo-room4.jpg" alt="Piccolo Mondolino Raum 4" />
        </a>
      </div>
    </div>
  )
}

