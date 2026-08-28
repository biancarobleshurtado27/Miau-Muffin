import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import CatCard from '../components/CatCard';
import { catsData } from '../data/cats';

/**
 * Home Page
 * Hero section with cozy atmosphere, stats counter, featured cats grid,
 * cafe experience pillars, visitor reviews, and visit booking highlight.
 */
export default function Home({ onNavigate, onSelectCat }) {
  const featuredCats = catsData.filter(cat => cat.featured).slice(0, 3);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText('Calle de los Ronroneos 42, Barrio Miau');
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <div className="home-page page-wrapper">
      {/* Hero Banner Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-live-badge">
              <span className="live-pulse-dot"></span>
              <span>¡Abierto hoy! 10:00 - 20:30 • Ronroneos listos ☕</span>
            </div>

            <h1 className="hero-title">
              Donde el buen café huele a hogar y los abrazos tienen <span className="highlight-text">bigotitos</span>.
            </h1>

            <p className="hero-description">
              Bienvenido a <strong>Miau & Muffin</strong>, el primer cat café de la ciudad diseñado para relajarte con repostería artesanal mientras convives con gatitos rescatados que buscan un hogar para siempre.
            </p>

            <div className="hero-cta-group">
              <button 
                className="btn btn-primary btn-lg btn-pill"
                onClick={() => onNavigate('cats')}
              >
                <span>Conoce a los Gatitos</span>
                <span>🐾</span>
              </button>
              <button 
                className="btn btn-secondary btn-lg btn-pill"
                onClick={() => onNavigate('menu')}
              >
                <span>Ver Menú Delicioso</span>
                <span>🧁</span>
              </button>
            </div>

            {/* Quick trust perks */}
            <div className="hero-perks">
              <div className="perk-item">
                <span className="perk-icon">✨</span>
                <span>Ambiente libre de estrés</span>
              </div>
              <div className="perk-item">
                <span className="perk-icon">🌱</span>
                <span>Café 100% orgánico y ético</span>
              </div>
              <div className="perk-item">
                <span className="perk-icon">💖</span>
                <span>Adopción responsable</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="hero-visual">
            <div className="hero-main-card">
              <div className="hero-cat-img-box">
                <img 
                  src="https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80" 
                  alt="Gatito en Miau & Muffin"
                  className="hero-main-img" 
                />
                <div className="floating-card-badge top-badge">
                  <span className="badge-icon">🧁</span>
                  <div>
                    <strong>Muffin del Día</strong>
                    <p>Arándanos & Vainilla</p>
                  </div>
                </div>

                <div className="floating-card-badge bottom-badge">
                  <span className="badge-icon">🐱</span>
                  <div>
                    <strong>Michi Anfitrión</strong>
                    <p>Misha te espera</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-number">140+</span>
              <span className="stat-label">Adopciones Felices</span>
              <span className="stat-sub">Hogares encontrados</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">8</span>
              <span className="stat-label">Michis Residentes</span>
              <span className="stat-sub">Listos para caricias</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">100%</span>
              <span className="stat-label">Café de Especialidad</span>
              <span className="stat-sub">Tueste artesano</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">∞</span>
              <span className="stat-label">Ronroneos Diarios</span>
              <span className="stat-sub">Terapia antiestrés</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cats Section */}
      <section className="featured-cats-section">
        <div className="container">
          <SectionTitle
            tag="Nuestros Anfitriones"
            title="Gatitos Destacados de la Semana"
            subtitle="Conoce a algunos de nuestros michis residentes. Cada uno tiene una personalidad única y un corazón listo para dar amor."
          />

          <div className="grid-3">
            {featuredCats.map((cat) => (
              <CatCard
                key={cat.id}
                cat={cat}
                onSelectCat={onSelectCat}
              />
            ))}
          </div>

          <div className="center-action-box">
            <button 
              className="btn btn-primary btn-pill btn-lg"
              onClick={() => onNavigate('cats')}
            >
              <span>Ver todos los {catsData.length} gatitos</span>
              <span>🐾</span>
            </button>
          </div>
        </div>
      </section>

      {/* Why Miau & Muffin Experience */}
      <section className="experience-section">
        <div className="container">
          <SectionTitle
            tag="La Experiencia"
            title="¿Por qué visitar Miau & Muffin?"
            subtitle="Creamos un espacio donde el bienestar animal y el amor por el buen café se unen en perfecta armonía."
          />

          <div className="grid-3">
            <div className="card-cozy exp-card">
              <div className="exp-icon-box">☕</div>
              <h3 className="exp-title">Cafetería de Especialidad</h3>
              <p className="exp-desc">
                Granos de café seleccionados de origen ético, bebidas frías de temporada y repostería recién horneada con recetas irresistibles.
              </p>
            </div>

            <div className="card-cozy exp-card highlight-exp">
              <div className="exp-icon-box">🐾</div>
              <h3 className="exp-title">Terapia de Ronroneos</h3>
              <p className="exp-desc">
                Está científicamente comprobado que la vibración del ronroneo felino reduce la ansiedad y el estrés. ¡Ven a recargar energía positiva!
              </p>
            </div>

            <div className="card-cozy exp-card">
              <div className="exp-icon-box">🏡</div>
              <h3 className="exp-title">Adopción Responsable</h3>
              <p className="exp-desc">
                Todos nuestros gatitos provienen de rescates. Puedes conocer su personalidad real en un ambiente relajado antes de formalizar la adopción.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Booking Banner */}
      <section className="visit-banner-section">
        <div className="container">
          <div className="visit-banner-card">
            <div className="visit-banner-content">
              <span className="badge badge-primary">✨ Te esperamos con una patita arriba</span>
              <h2 className="visit-title">¿Listo para un café lleno de caricias?</h2>
              <p className="visit-text">
                No requieres reserva obligatoria para tomar café, pero puedes apartar tu espacio para asegurar tu mesa en horarios concurridos de fin de semana.
              </p>

              <div className="visit-info-pills">
                <div className="info-item">
                  <span className="info-icon">📍</span>
                  <span>Calle de los Ronroneos 42</span>
                  <button 
                    className="copy-btn" 
                    onClick={handleCopyAddress}
                    title="Copiar dirección"
                  >
                    {copiedAddress ? '¡Copiado! ✓' : 'Copiar'}
                  </button>
                </div>
                <div className="info-item">
                  <span className="info-icon">⏰</span>
                  <span>Lun-Dom: 10:00 - 20:30</span>
                </div>
              </div>

              <div className="visit-actions">
                <button 
                  className="btn btn-primary btn-pill"
                  onClick={() => onNavigate('adopt')}
                >
                  Postular para Adopción 💖
                </button>
                <button 
                  className="btn btn-secondary btn-pill"
                  onClick={() => onNavigate('about')}
                >
                  Conoce nuestras Reglas de Oro 📖
                </button>
              </div>
            </div>

            <div className="visit-banner-visual">
              <div className="banner-circle">
                <span className="banner-big-emoji">🐱☕🧁</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .hero-section {
          padding: 3rem 0 4rem 0;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .hero-live-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #ffffff;
          border: 1px solid var(--color-border-soft);
          padding: 0.35rem 0.95rem;
          border-radius: var(--radius-pill);
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-cafe);
          width: fit-content;
          box-shadow: var(--shadow-sm);
        }

        .live-pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--color-matcha);
          box-shadow: 0 0 0 0 rgba(168, 177, 140, 0.7);
          animation: pulseGlow 1.8s infinite;
        }

        .hero-title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.18;
          color: var(--color-text-main);
          letter-spacing: -0.03em;
        }

        .highlight-text {
          color: var(--color-primary-dark);
          position: relative;
          display: inline-block;
        }

        .highlight-text::after {
          content: '';
          position: absolute;
          bottom: 4px;
          left: 0;
          right: 0;
          height: 8px;
          background: rgba(244, 151, 142, 0.35);
          border-radius: var(--radius-pill);
          z-index: -1;
        }

        .hero-description {
          font-size: 1.12rem;
          color: var(--color-text-taupe);
          line-height: 1.6;
          max-width: 520px;
        }

        .hero-cta-group {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .hero-perks {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
          margin-top: 1rem;
          padding-top: 1.25rem;
          border-top: 1px dashed var(--color-border-subtle);
        }

        .perk-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-cafe);
        }

        /* Hero Visual */
        .hero-visual {
          position: relative;
        }

        .hero-main-card {
          position: relative;
          background: #ffffff;
          padding: 1rem;
          border-radius: var(--radius-2xl);
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--color-border-soft);
          transform: rotate(1deg);
          transition: transform 0.4s ease;
        }

        .hero-main-card:hover {
          transform: rotate(0deg) scale(1.02);
        }

        .hero-cat-img-box {
          position: relative;
          width: 100%;
          height: 420px;
          border-radius: var(--radius-xl);
          overflow: hidden;
        }

        .hero-main-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .floating-card-badge {
          position: absolute;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 0.65rem 1rem;
          border-radius: var(--radius-xl);
          display: flex;
          align-items: center;
          gap: 0.75rem;
          box-shadow: var(--shadow-md);
          border: 1px solid var(--color-border-subtle);
          animation: floatSlow 4s ease-in-out infinite alternate;
        }

        .floating-card-badge strong {
          display: block;
          font-size: 0.85rem;
          color: var(--color-text-main);
        }

        .floating-card-badge p {
          font-size: 0.76rem;
          color: var(--color-cafe);
          margin: 0;
        }

        .badge-icon {
          font-size: 1.4rem;
          background: var(--color-primary-subtle);
          padding: 0.25rem 0.45rem;
          border-radius: var(--radius-md);
        }

        .top-badge {
          top: 18px;
          right: 18px;
        }

        .bottom-badge {
          bottom: 18px;
          left: 18px;
          animation-delay: 2s;
        }

        /* Stats Section */
        .stats-section {
          padding: 2.5rem 0;
          background: rgba(255, 255, 255, 0.6);
          border-top: 1px solid var(--color-border-subtle);
          border-bottom: 1px solid var(--color-border-subtle);
          margin-bottom: 4rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          text-align: center;
        }

        .stat-card {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .stat-number {
          font-family: var(--font-heading);
          font-size: 2.4rem;
          font-weight: 800;
          color: var(--color-primary-dark);
          line-height: 1;
        }

        .stat-label {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--color-text-main);
        }

        .stat-sub {
          font-size: 0.8rem;
          color: var(--color-text-light);
        }

        /* Featured section */
        .featured-cats-section {
          padding: 3rem 0;
        }

        .center-action-box {
          text-align: center;
          margin-top: 3rem;
        }

        /* Experience section */
        .experience-section {
          padding: 4rem 0;
        }

        .exp-card {
          padding: 2.2rem 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          background: #ffffff;
        }

        .highlight-exp {
          border: 2px solid var(--color-secondary);
          background: linear-gradient(180deg, #ffffff 0%, var(--bg-surface) 100%);
        }

        .exp-icon-box {
          font-size: 2rem;
          background: var(--color-primary-subtle);
          width: 54px;
          height: 54px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(244, 151, 142, 0.2);
        }

        .exp-title {
          font-size: 1.3rem;
          color: var(--color-text-main);
        }

        .exp-desc {
          font-size: 0.92rem;
          color: var(--color-text-taupe);
          line-height: 1.55;
        }

        /* Visit Banner */
        .visit-banner-section {
          padding: 3rem 0 4rem 0;
        }

        .visit-banner-card {
          background: linear-gradient(135deg, #ffffff 0%, var(--color-primary-subtle) 100%);
          border: 1px solid var(--color-secondary);
          border-radius: var(--radius-2xl);
          padding: 3.5rem;
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 2.5rem;
          align-items: center;
          box-shadow: var(--shadow-lg);
        }

        .visit-banner-content {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .visit-title {
          font-size: 2.2rem;
          color: var(--color-text-main);
        }

        .visit-text {
          font-size: 1.05rem;
          color: var(--color-text-taupe);
          line-height: 1.6;
        }

        .visit-info-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: #ffffff;
          padding: 0.5rem 0.9rem;
          border-radius: var(--radius-pill);
          border: 1px solid var(--color-border-soft);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--color-text-main);
        }

        .copy-btn {
          background: var(--color-primary-subtle);
          border: none;
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-pill);
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--color-primary-dark);
          cursor: pointer;
        }

        .visit-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .visit-banner-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .banner-circle {
          width: 220px;
          height: 220px;
          background: radial-gradient(circle, #ffffff 30%, var(--color-secondary-light) 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
          animation: floatSlow 5s ease-in-out infinite;
        }

        .banner-big-emoji {
          font-size: 3.5rem;
          letter-spacing: 0.1em;
        }

        @media (max-width: 950px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-content {
            align-items: center;
          }
          .hero-title {
            font-size: 2.3rem;
          }
          .hero-cta-group, .hero-perks {
            justify-content: center;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .visit-banner-card {
            grid-template-columns: 1fr;
            padding: 2rem;
            text-align: center;
          }
          .visit-info-pills, .visit-actions {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
