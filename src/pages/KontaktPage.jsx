export default function KontaktPage() {
  return (
    <div className="page page-text">
      <h2 className="page-title">Kontakt</h2>

      <div className="two-col">
        <div className="col">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <label className="field">
              <span className="label">
                Name <span className="req">*</span>
              </span>
              <input type="text" required />
            </label>

            <label className="field">
              <span className="label">
                E-Mail <span className="req">*</span>
              </span>
              <input type="email" required />
            </label>

            <label className="field">
              <span className="label">
                Nachricht <span className="req">*</span>
              </span>
              <textarea rows={7} required />
            </label>

            <div className="form-actions">
              <button className="send-btn" type="submit">
                Absenden
              </button>
            </div>
          </form>
        </div>

        <div className="col">
          <div className="social-links">
            <a className="social-pill" href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram">
              <span className="icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm10 2H7a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm-5 3.5A4.5 4.5 0 1112 16a4.5 4.5 0 010-9zm0 2A2.5 2.5 0 1014.5 12 2.5 2.5 0 0012 9.5zM17.5 6.8a1 1 0 11-1 1 1 1 0 011-1z" />
                </svg>
              </span>
              Instagram (Platzhalter)
            </a>
            <a className="social-pill" href="#" onClick={(e) => e.preventDefault()} aria-label="Facebook">
              <span className="icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </span>
              Facebook (Platzhalter)
            </a>
            <a className="social-pill" href="#" onClick={(e) => e.preventDefault()} aria-label="Google Business">
              <span className="icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7zm0 9.5A2.5 2.5 0 109.5 9 2.5 2.5 0 0012 11.5z" />
                </svg>
              </span>
              Google Business (Platzhalter)
            </a>
          </div>

          <div className="standorte">
            <div className="block-title">Standorte</div>
            <ul className="standorte-list">
              <li>Einsiedlerstrasse 292, 8810 Horgen</li>
              <li>Bachtelstrasse 48a, 8810 Horgen</li>
              <li>Erlenstrasse 73, 8810 Horgen</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="form-hint">Hinweis: Bitte die mit * gekennzeichneten Felder ausfüllen.</div>
    </div>
  )
}

