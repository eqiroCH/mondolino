const pdfs = [
  { title: 'Anmeldeformular Mondolino (Platzhalter)', filename: 'Anmeldeformular Mondolino.pdf' },
  { title: 'Anmeldeformular Piccolo Mondolino (Platzhalter)', filename: 'Anmeldeformular Piccolo Mondolino.pdf' },
  { title: 'Anmeldeformular Mondolino in der Fischenrüti (Platzhalter)', filename: 'Anmeldeformular Fischenrüti.pdf' },
  { title: 'Mietvertrag Räume für Kinder (Platzhalter)', filename: 'Mietvertrag Räume für Kinder.pdf' },
]

export default function AnmeldungsformularePage() {
  return (
    <div className="page page-text">
      <h2 className="page-title">Anmeldungsformulare</h2>

      <div className="pdf-list">
        {pdfs.map((p) => (
          <div key={p.title} className="pdf-row">
            <div className="download-info">
              <img src="/images/pdf-icon.png" alt="PDF" className="pdf-icon" />
              <div className="pdf-details">
                <span className="pdf-title">{p.title}</span>
                <span className="pdf-filename">{p.filename}</span>
                <span className="pdf-type">Adobe Acrobat Dokument</span>
                <span className="pdf-size">[– KB]</span>
              </div>
            </div>
            <button className="download-btn" type="button" disabled>
              Download
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

