import { svgPlaceholderDataUri } from '../utils/placeholders'

export default function TeamPage() {
  return (
    <div className="page page-text">
      <h2 className="page-title">Anna</h2>

      <section className="team-section">
        <div className="team-grid">
          <div className="team-copy body-text">
            <div className="team-role">Geschäftsleiterin</div>
            <p>
              Text-Inhalt (Platzhalter). Hier kommt die Beschreibung wie auf der Originalseite rein. Auf Wunsch kann
              ich das später 1:1 übernehmen, sobald du mir den Text gibst.
            </p>
          </div>
          <div className="team-photo">
            <img
              src={svgPlaceholderDataUri({ text: 'Portrait Platzhalter', width: 700, height: 900 })}
              alt="Portrait Platzhalter"
            />
          </div>
        </div>
      </section>

      <section className="team-section">
        <h3 className="section-heading-orange">Assistentin</h3>
        <div className="team-grid">
          <div className="team-copy body-text">
            <p>
              Text-Inhalt (Platzhalter). Bei Personenbildern verwende ich wie gewünscht nur Platzhalter.
            </p>
          </div>
          <div className="team-photo">
            <img
              src={svgPlaceholderDataUri({ text: 'Portrait Platzhalter', width: 700, height: 900 })}
              alt="Portrait Platzhalter"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

