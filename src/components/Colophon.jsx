import { Link } from 'react-router-dom'

export default function Colophon() {
  return (
    <footer className="colophon">
      <div className="mono mono-sm">
        <div className="mut">© 2026 THE WELLS GROUP</div>
        <div>INDEPENDENT STUDIO</div>
        <div>RHODE ISLAND, USA</div>
      </div>
      <div className="mono mono-sm">
        <div className="mut">COLOPHON</div>
        <div>SET IN ARCHIVO &amp; IBM PLEX MONO</div>
        <div>DESIGNED &amp; BUILT IN-HOUSE</div>
      </div>
      <div className="mono mono-sm">
        <div className="mut">CONTACT</div>
        <div>
          <a href="mailto:support@thewellsgroupri.com" className="colophon-link">
            SUPPORT@THEWELLSGROUPRI.COM
          </a>
        </div>
        <div>
          <Link to="/request-briefing" className="colophon-link">REQUEST A BRIEFING →</Link>
        </div>
      </div>
      <div className="mono mono-sm">
        <div className="mut">DOCUMENT</div>
        <div>WG-HP-03 / REVISION C</div>
        <div>
          <Link to="/client-intake" className="colophon-link faint">STAFF: NEW PROJECT INTAKE</Link>
        </div>
      </div>
      <div className="big-mark" aria-hidden="true">Wells Group</div>
    </footer>
  )
}
