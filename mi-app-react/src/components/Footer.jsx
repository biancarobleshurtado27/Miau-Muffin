import { useState } from 'react';

/**
 * Footer Component
 * Cozy, detailed footer with brand info, opening hours, quick links,
 * newsletter sign-up with sweet feedback, and animal welfare quote.
 */
export default function Footer({ onNavigate }) {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim() && /\S+@\S+\.\S+/.test(emailInput)) {
      setSubscribed(true);
      setTimeout(() => {
        setEmailInput('');
      }, 3000);
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-wave-shape" aria-hidden="true">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,60 C650,160 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
        </svg>
      </div>

      <div className="container footer-content-wrap">
        <div className="footer-main-grid">
          {/* Col 1: Brand & Philosophy */}
          <div className="footer-col brand-col">
            <div className="footer-brand-logo">
              <span className="footer-emoji-badge">🐾</span>
              <span className="footer-brand-name">Miau & Muffin</span>
            </div>
            <p className="footer-bio">
              Un santuario acogedor de café de especialidad y amor felino. Cada taza apoya el rescate y cuidado de gatitos en búsqueda de su hogar para siempre.
            </p>
            <div className="footer-socials">
              <a href="#instagram" className="social-pill" aria-label="Instagram">📸 @miauandmuffin</a>
              <a href="#tiktok" className="social-pill" aria-label="TikTok">🎵 @miau.muffin</a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="footer-col links-col">
            <h4 className="footer-heading">Navegación</h4>
            <ul className="footer-links-list">
              <li>
                <button onClick={() => onNavigate('home')} className="footer-link-btn">
                  🏠 Inicio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('cats')} className="footer-link-btn">
                  🐱 Conoce a los Gatitos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('adopt')} className="footer-link-btn">
                  💖 Proceso de Adopción
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="footer-link-btn">
                  🧁 Menú & Repostería
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="footer-link-btn">
                  ✨ Nuestra Historia & Visita
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Hours & Location */}
          <div className="footer-col hours-col">
            <h4 className="footer-heading">Horarios & Visitas</h4>
            <div className="hours-list">
              <div className="hour-item">
                <span className="day">Lunes a Viernes:</span>
                <span className="time">10:00 - 20:30</span>
              </div>
              <div className="hour-item">
                <span className="day">Sábados y Domingos:</span>
                <span className="time">09:30 - 21:30</span>
              </div>
              <div className="hour-item special">
                <span className="day">Hora de Siesta Felina:</span>
                <span className="time">14:30 - 15:30 (Tranquilidad)</span>
              </div>
            </div>
            <div className="location-info">
              <span className="location-icon">📍</span>
              <span>Calle de los Ronroneos 42, Barrio Miau</span>
            </div>
          </div>

          {/* Col 4: Newsletter Club Michi */}
          <div className="footer-col club-col">
            <h4 className="footer-heading">Club Miau & Muffin</h4>
            <p className="newsletter-text">
              Recibe noticias de nuevos rescates, eventos con gatitos y promociones en muffins.
            </p>
            {subscribed ? (
              <div className="newsletter-success">
                <span>🎉 ¡Bienvenido al club de los ronroneos!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="newsletter-input"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary btn-sm btn-pill">
                  Unirme 🐾
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © {new Date().getFullYear()} <strong>Miau & Muffin Cat Café</strong> • Hecho con mucho amor, café y ronroneos.
          </p>
          <div className="bottom-badges">
            <span className="welfare-badge">🐾 100% Amigos de los Animales</span>
            <span className="welfare-badge">☕ Café 100% Ético y Orgánico</span>
          </div>
        </div>
      </div>

      <style>{`
        .site-footer {
          position: relative;
          background: #ffffff;
          border-top: 1px solid var(--color-border-soft);
          padding-top: 3.5rem;
          padding-bottom: 2rem;
          margin-top: 5rem;
          z-index: 10;
        }

        .footer-wave-shape {
          position: absolute;
          top: -35px;
          left: 0;
          right: 0;
          width: 100%;
          overflow: hidden;
          line-height: 0;
          color: #ffffff;
          pointer-events: none;
        }

        .footer-wave-shape svg {
          width: 100%;
          height: 36px;
        }

        .footer-main-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1.2fr 1.2fr;
          gap: 2.5rem;
          margin-bottom: 3rem;
        }

        .footer-brand-logo {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.85rem;
        }

        .footer-emoji-badge {
          font-size: 1.5rem;
          background: var(--color-primary-subtle);
          padding: 0.35rem 0.5rem;
          border-radius: var(--radius-md);
        }

        .footer-brand-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.4rem;
          color: var(--color-text-main);
        }

        .footer-bio {
          font-size: 0.88rem;
          color: var(--color-text-taupe);
          line-height: 1.55;
          margin-bottom: 1.25rem;
        }

        .footer-socials {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .social-pill {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--color-cafe);
          background: var(--bg-surface);
          border: 1px solid var(--color-border-subtle);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-pill);
          transition: all var(--transition-fast);
        }

        .social-pill:hover {
          color: var(--color-primary-dark);
          border-color: var(--color-primary);
          background: var(--color-primary-subtle);
        }

        .footer-heading {
          font-size: 1.05rem;
          color: var(--color-text-main);
          margin-bottom: 1.1rem;
          position: relative;
          padding-bottom: 0.4rem;
        }

        .footer-heading::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 32px;
          height: 3px;
          background: var(--color-primary);
          border-radius: var(--radius-pill);
        }

        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .footer-link-btn {
          background: none;
          border: none;
          color: var(--color-text-taupe);
          font-size: 0.9rem;
          cursor: pointer;
          padding: 0;
          text-align: left;
          transition: color var(--transition-fast);
        }

        .footer-link-btn:hover {
          color: var(--color-primary-dark);
          transform: translateX(3px);
        }

        .hours-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.86rem;
          margin-bottom: 1rem;
        }

        .hour-item {
          display: flex;
          justify-content: space-between;
          border-bottom: 1px dashed var(--color-border-subtle);
          padding-bottom: 0.35rem;
        }

        .hour-item.special {
          color: var(--color-cafe);
          font-style: italic;
        }

        .location-info {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--color-text-taupe);
          background: var(--bg-surface);
          padding: 0.5rem 0.8rem;
          border-radius: var(--radius-md);
        }

        .newsletter-text {
          font-size: 0.86rem;
          color: var(--color-text-taupe);
          margin-bottom: 0.85rem;
        }

        .newsletter-form {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .newsletter-input {
          padding: 0.6rem 0.9rem;
          border-radius: var(--radius-pill);
          border: 1px solid var(--color-border-soft);
          background: var(--bg-surface);
          font-size: 0.88rem;
          outline: none;
        }

        .newsletter-input:focus {
          border-color: var(--color-primary);
        }

        .newsletter-success {
          padding: 0.75rem;
          background: var(--color-matcha-bg);
          color: var(--color-matcha-dark);
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          font-weight: 600;
        }

        .footer-bottom-bar {
          padding-top: 1.75rem;
          border-top: 1px solid var(--color-border-subtle);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .copyright-text {
          font-size: 0.85rem;
          color: var(--color-text-light);
        }

        .bottom-badges {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
        }

        .welfare-badge {
          font-size: 0.75rem;
          background: var(--bg-surface);
          border: 1px solid var(--color-border-subtle);
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-pill);
          color: var(--color-text-taupe);
          font-weight: 500;
        }

        @media (max-width: 980px) {
          .footer-main-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 580px) {
          .footer-main-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom-bar {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
