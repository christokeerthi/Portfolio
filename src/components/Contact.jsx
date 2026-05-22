import { profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-header center">
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="contact-sub">
            Open to frontend roles, freelance work, and collaboration. Let's build something great.
          </p>
        </div>
        <div className="contact-grid">
          <a href={`mailto:${profile.email}`} className="contact-card">
            <div className="contact-card-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div>
              <p className="contact-card-label">Email</p>
              <p className="contact-card-value">{profile.email}</p>
            </div>
          </a>
          <a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer" className="contact-card">
            <div className="contact-card-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </div>
            <div>
              <p className="contact-card-label">LinkedIn</p>
              <p className="contact-card-value">{profile.linkedin}</p>
            </div>
          </a>
          <div className="contact-card no-link">
            <div className="contact-card-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .9h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
            </div>
            <div>
              <p className="contact-card-label">Phone</p>
              <p className="contact-card-value">{profile.phone}</p>
            </div>
          </div>
          <a href={`https://${profile.website}`} target="_blank" rel="noreferrer" className="contact-card">
            <div className="contact-card-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
              </svg>
            </div>
            <div>
              <p className="contact-card-label">Website</p>
              <p className="contact-card-value">{profile.website}</p>
            </div>
          </a>
        </div>
        <footer className="footer">
          <p>© 2024 Christo K · Built with React.js</p>
        </footer>
      </div>
    </section>
  );
}
