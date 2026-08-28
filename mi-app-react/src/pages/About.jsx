import SectionTitle from '../components/SectionTitle';

/**
 * About Page
 * Brand history, mission & values, rules of feline etiquette,
 * detailed schedules and cozy interactive location guide.
 */
export default function About({ onNavigate }) {
  const rules = [
    {
      icon: '😴',
      title: 'Respeta sus Siestas',
      desc: 'Los gatos duermen entre 14 y 18 horas diarias. Si un michi está durmiendo, por favor acarícialo solo si él se despierta.'
    },
    {
      icon: '📸',
      title: 'Fotos Sin Flash',
      desc: 'Los ojos felinos son sumamente sensibles a la luz intensa. ¡Toma todas las fotos y vídeos que quieras pero sin flash!'
    },
    {
      icon: '🧸',
      title: 'Caricias a su Ritmo',
      desc: 'Extiende suavemente tu mano para que te huela primero. A la mayoría les fascina bajo la barbilla y detrás de las orejitas.'
    },
    {
      icon: '🚫',
      title: 'No dar Comida Humana',
      desc: 'Aunque te miren con ojitos tiernos, el café, chocolate y lácteos no son aptos para ellos. Disponemos de snacks aprobados.'
    },
    {
      icon: '👟',
      title: 'Desinfección al Entrar',
      desc: 'Te ofreceremos gel desinfectante para manos y patucos suaves para mantener las salas de descanso limpias y seguras.'
    },
    {
      icon: '👶',
      title: 'Supervisión Infantil',
      desc: 'Los niños son bienvenidos y deben estar siempre acompañados por un adulto para garantizar la tranquilidad de los michis.'
    }
  ];

  return (
    <div className="about-page page-wrapper">
      <div className="container">
        {/* Header */}
        <SectionTitle
          tag="Nuestra Esencia"
          title="La Historia de Miau & Muffin"
          subtitle="Un sueño nacido del amor por los gatos callejeros y la pasión por el buen café de especialidad."
        />

        {/* Story Section */}
        <section className="story-section">
          <div className="card-cozy story-main-card">
            <div className="story-grid">
              <div className="story-content">
                <span className="badge badge-primary">✨ Desde 2021</span>
                <h3 className="story-title">Cómo nació este pequeño refugio</h3>
                <p>
                  Todo comenzó cuando rescatamos a <em>Misha</em>, una pequeña gatita atigrada que apareció empapada frente a una panadería local en una fría tarde de otoño. Entre tazas de café y ronroneos reparadores, nos dimos cuenta de lo transformador que es el vínculo entre humanos y felinos.
                </p>
                <p>
                  Así nació <strong>Miau & Muffin</strong>: un espacio pensado con estética <em>Cozy Modernism</em>, lleno de luz natural, materiales nobles, plantas seguras y pasarelas de madera donde los gatitos rescatados viven en semilibertad mientras esperan a su familia definitiva.
                </p>
                <p>
                  No somos una tienda de animales: somos un hogar temporal digno, cálido y lleno de mimos donde cada taza de café financia tratamientos veterinarios, cirugías y alimento premium.
                </p>
              </div>

              <div className="story-visual">
                <div className="story-image-box">
                  <img 
                    src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80" 
                    alt="Misha la gatita fundadora" 
                    className="story-cat-img"
                  />
                  <div className="founder-caption">
                    <span>👑 Misha • Nuestra gatita fundadora</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="values-section">
          <SectionTitle
            tag="Nuestros Pilares"
            title="Misión & Compromiso"
            subtitle="Lo que nos mueve cada mañana al abrir las puertas de la cafetería."
          />

          <div className="grid-3">
            <div className="card-cozy value-card">
              <div className="val-icon">🐾</div>
              <h4 className="val-title">Bienestar Animal Primero</h4>
              <p className="val-desc">
                Los gatitos son los verdaderos dueños del café. Tienen cuartos privados de descanso a los que pueden retirarse cuando deseen intimidad.
              </p>
            </div>

            <div className="card-cozy value-card">
              <div className="val-icon">☕</div>
              <h4 className="val-title">Café Ético y Sostenible</h4>
              <p className="val-desc">
                Servimos granos con certificación de comercio justo y empaques 100% compostables para cuidar también el planeta.
              </p>
            </div>

            <div className="card-cozy value-card">
              <div className="val-icon">🏡</div>
              <h4 className="val-title">Adopciones de Corazón</h4>
              <p className="val-desc">
                Evaluamos cada solicitud con dedicación para lograr un emparejamiento perfecto y duradero entre adoptante y felino.
              </p>
            </div>
          </div>
        </section>

        {/* Golden Rules */}
        <section className="rules-section">
          <SectionTitle
            tag="Convivencia Armoniosa"
            title="Las 6 Reglas de Oro en Miau & Muffin"
            subtitle="Para que tu experiencia y la de nuestros michis sea mágica, relajante y segura."
          />

          <div className="grid-3 rules-grid">
            {rules.map((rule, idx) => (
              <div key={idx} className="card-cozy rule-card">
                <span className="rule-icon">{rule.icon}</span>
                <h4 className="rule-title">{rule.title}</h4>
                <p className="rule-desc">{rule.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Location & Opening Hours */}
        <section className="location-section">
          <div className="card-cozy location-card">
            <div className="location-grid">
              <div className="location-info-col">
                <span className="badge badge-primary">📍 Encuéntranos</span>
                <h3 className="location-title">Tu rincón favorito en la ciudad</h3>
                <p className="location-desc">
                  Ubicados en el corazón del distrito creativo, en una calle peatonal tranquila rodeada de árboles y calma.
                </p>

                <div className="details-list">
                  <div className="detail-item">
                    <span className="d-icon">🗺️</span>
                    <div>
                      <strong>Dirección</strong>
                      <p>Calle de los Ronroneos 42, Barrio Miau, 28004</p>
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="d-icon">🚇</span>
                    <div>
                      <strong>Transporte Cercano</strong>
                      <p>Metro Estación Gatuna (Línea 2) • Bus 34 y 78</p>
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="d-icon">⏰</span>
                    <div>
                      <strong>Horario Semanal</strong>
                      <p>Lunes a Viernes: 10:00 – 20:30<br/>Sábados y Domingos: 09:30 – 21:30</p>
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="d-icon">📞</span>
                    <div>
                      <strong>Teléfono & WhatsApp</strong>
                      <p>+34 912 345 678 • hola@miauandmuffin.cat</p>
                    </div>
                  </div>
                </div>

                <div className="location-actions">
                  <button 
                    className="btn btn-primary btn-pill"
                    onClick={() => onNavigate('cats')}
                  >
                    Ver Gatitos Disponibles 🐾
                  </button>
                  <button 
                    className="btn btn-secondary btn-pill"
                    onClick={() => onNavigate('menu')}
                  >
                    Ver Carta de Cafés ☕
                  </button>
                </div>
              </div>

              {/* Styled Mock Map Container */}
              <div className="map-col">
                <div className="styled-map-container">
                  <div className="map-art-overlay">
                    <div className="map-pin-pulse">
                      <span className="pin-michi">🐱📍</span>
                      <div className="pin-popup">
                        <strong>Miau & Muffin</strong>
                        <span>¡Aquí te esperamos!</span>
                      </div>
                    </div>
                    <div className="map-landmark park">🌳 Parque de los Bigotes</div>
                    <div className="map-landmark metro">🚇 Metro Central Miau</div>
                    <div className="map-street street-1">Calle de los Ronroneos</div>
                    <div className="map-street street-2">Avenida del Pastel</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        .about-page {
          padding: 2rem 0 4rem 0;
        }

        .story-section {
          margin-bottom: 4.5rem;
        }

        .story-main-card {
          padding: 3rem;
          background: #ffffff;
          border: 1px solid var(--color-border-soft);
        }

        .story-grid {
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        .story-content {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .story-title {
          font-size: 2.1rem;
          color: var(--color-text-main);
        }

        .story-visual {
          position: relative;
        }

        .story-image-box {
          position: relative;
          height: 380px;
          border-radius: var(--radius-2xl);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          border: 1px solid var(--color-border-soft);
        }

        .story-cat-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .founder-caption {
          position: absolute;
          bottom: 12px;
          left: 12px;
          right: 12px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(8px);
          padding: 0.6rem 1rem;
          border-radius: var(--radius-pill);
          text-align: center;
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--color-text-main);
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        /* Values */
        .values-section {
          margin-bottom: 4.5rem;
        }

        .value-card {
          padding: 2.25rem 1.75rem;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .val-icon {
          font-size: 2.2rem;
          background: var(--color-primary-subtle);
          width: 52px;
          height: 52px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .val-title {
          font-size: 1.25rem;
          color: var(--color-text-main);
        }

        .val-desc {
          font-size: 0.9rem;
          color: var(--color-text-taupe);
          line-height: 1.5;
        }

        /* Rules */
        .rules-section {
          margin-bottom: 4.5rem;
        }

        .rules-grid {
          gap: 1.5rem;
        }

        .rule-card {
          padding: 1.75rem;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border: 1px solid var(--color-border-subtle);
        }

        .rule-icon {
          font-size: 2rem;
          margin-bottom: 0.35rem;
        }

        .rule-title {
          font-size: 1.15rem;
          color: var(--color-text-main);
        }

        .rule-desc {
          font-size: 0.88rem;
          color: var(--color-text-taupe);
          line-height: 1.45;
        }

        /* Location */
        .location-card {
          padding: 3rem;
          background: linear-gradient(135deg, #ffffff 0%, var(--bg-surface-subtle) 100%);
          border: 1px solid var(--color-secondary);
        }

        .location-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        .location-info-col {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .location-title {
          font-size: 2rem;
          color: var(--color-text-main);
        }

        .location-desc {
          font-size: 1rem;
          color: var(--color-text-taupe);
        }

        .details-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .detail-item {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          font-size: 0.92rem;
        }

        .d-icon {
          font-size: 1.4rem;
          background: #ffffff;
          padding: 0.4rem;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
        }

        .detail-item strong {
          display: block;
          color: var(--color-text-main);
          font-size: 0.88rem;
        }

        .detail-item p {
          color: var(--color-text-taupe);
          font-size: 0.88rem;
          margin: 0;
          line-height: 1.4;
        }

        .location-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        /* Map Art */
        .styled-map-container {
          width: 100%;
          height: 380px;
          border-radius: var(--radius-2xl);
          background: #eef3e8;
          border: 2px solid var(--color-border-soft);
          position: relative;
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }

        .map-art-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(#d5dfcc 1.5px, transparent 1.5px),
            linear-gradient(to right, #e2ebd9 1px, transparent 1px),
            linear-gradient(to bottom, #e2ebd9 1px, transparent 1px);
          background-size: 20px 20px, 60px 60px, 60px 60px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .map-street {
          position: absolute;
          font-size: 0.75rem;
          font-weight: 700;
          color: #7b886b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .street-1 {
          top: 35%;
          left: 10%;
          background: #ffffff;
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-pill);
          border: 1px dashed var(--color-matcha);
        }

        .street-2 {
          bottom: 25%;
          right: 12%;
          background: #ffffff;
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-pill);
        }

        .map-landmark {
          position: absolute;
          font-size: 0.8rem;
          font-weight: 600;
          background: #ffffff;
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-pill);
          box-shadow: var(--shadow-sm);
        }

        .park {
          top: 15%;
          right: 15%;
          color: #3b6329;
          border: 1px solid #c0d8b1;
        }

        .metro {
          bottom: 15%;
          left: 15%;
          color: #934842;
          border: 1px solid var(--color-secondary);
        }

        .map-pin-pulse {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: floatSlow 3s ease-in-out infinite;
          z-index: 10;
        }

        .pin-michi {
          font-size: 2.8rem;
          filter: drop-shadow(0 6px 12px rgba(244, 151, 142, 0.45));
        }

        .pin-popup {
          background: #ffffff;
          border: 2px solid var(--color-primary);
          padding: 0.4rem 0.85rem;
          border-radius: var(--radius-pill);
          box-shadow: var(--shadow-md);
          text-align: center;
          margin-top: -8px;
        }

        .pin-popup strong {
          display: block;
          font-size: 0.82rem;
          color: var(--color-text-main);
        }

        .pin-popup span {
          font-size: 0.72rem;
          color: var(--color-cafe);
        }

        @media (max-width: 900px) {
          .story-grid, .location-grid {
            grid-template-columns: 1fr;
          }
          .story-main-card, .location-card {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
