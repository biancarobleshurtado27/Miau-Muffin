import { useEffect } from 'react';

/**
 * Modal Component
 * Accessible, animated modal dialog with backdrop blur, keyboard ESC support,
 * and rich cat profile display.
 */
export default function Modal({ isOpen, onClose, cat, onAdoptClick }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !cat) return null;

  const isAvailable = cat.status === 'disponible';

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          className="modal-close-btn" 
          onClick={onClose}
          aria-label="Cerrar ventana"
        >
          ✕
        </button>

        <div className="modal-body-layout">
          {/* Cat Image / Banner */}
          <div className="modal-image-col">
            <div className="modal-image-wrapper">
              <img 
                src={cat.image} 
                alt={`Foto de ${cat.name}`} 
                className="modal-cat-img"
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="cat-img-fallback modal-fallback" style={{ display: 'none' }}>
                <span className="fallback-emoji">{cat.emoji}</span>
              </div>
              <span className={`status-badge-overlay ${isAvailable ? 'available' : 'reserved'}`}>
                {isAvailable ? '🌿 Disponible para adopción' : '🧡 En proceso de reserva'}
              </span>
            </div>

            <div className="modal-quick-stats">
              <div className="stat-pill">
                <span className="stat-label">Edad</span>
                <span className="stat-value">{cat.age}</span>
              </div>
              <div className="stat-pill">
                <span className="stat-label">Género</span>
                <span className="stat-value">{cat.gender}</span>
              </div>
              <div className="stat-pill">
                <span className="stat-label">Raza</span>
                <span className="stat-value">{cat.breed}</span>
              </div>
            </div>
          </div>

          {/* Cat Details & Story */}
          <div className="modal-info-col">
            <div className="modal-header">
              <div className="cat-title-row">
                <h3 className="modal-cat-name">{cat.name}</h3>
                <span className="modal-cat-emoji">{cat.emoji}</span>
              </div>
              <p className="modal-cat-desc">{cat.description}</p>
            </div>

            {/* Personality Tags */}
            <div className="modal-section">
              <h4 className="modal-section-title">✨ Personalidad</h4>
              <div className="personality-tags-list">
                {cat.personality.map((trait, index) => (
                  <span key={index} className="badge badge-tag">
                    🐾 {trait}
                  </span>
                ))}
              </div>
            </div>

            {/* Cat Story */}
            <div className="modal-section story-box">
              <h4 className="modal-section-title">📖 Su Historia en Miau & Muffin</h4>
              <p className="modal-story-text">{cat.story}</p>
            </div>

            {/* Fun Facts */}
            <div className="modal-facts-grid">
              <div className="fact-item">
                <span className="fact-icon">🛋️</span>
                <div>
                  <span className="fact-title">Lugar favorito:</span>
                  <p className="fact-desc">{cat.favoriteSpot}</p>
                </div>
              </div>
              <div className="fact-item">
                <span className="fact-icon">🧁</span>
                <div>
                  <span className="fact-title">Snack favorito:</span>
                  <p className="fact-desc">{cat.favoriteTreat}</p>
                </div>
              </div>
              <div className="fact-item">
                <span className="fact-icon">⚡</span>
                <div>
                  <span className="fact-title">Nivel de energía:</span>
                  <p className="fact-desc">{cat.energyLevel}</p>
                </div>
              </div>
              <div className="fact-item">
                <span className="fact-icon">🩺</span>
                <div>
                  <span className="fact-title">Salud:</span>
                  <p className="fact-desc">Vacunado • Esterilizado • Desparasitado</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="modal-actions-row">
              {isAvailable ? (
                <button 
                  className="btn btn-primary btn-lg btn-pill full-width-btn"
                  onClick={() => {
                    onAdoptClick(cat);
                    onClose();
                  }}
                >
                  <span>¡Quiero Adoptar a {cat.name}!</span>
                  <span>💖</span>
                </button>
              ) : (
                <div className="reserved-notice">
                  <span>🧡 Este gatito ya encontró su familia soñada. ¡Explora los otros michis disponibles!</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(29, 28, 13, 0.45);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1.5rem;
          animation: modalFadeIn 0.25s ease-out;
        }

        .modal-content {
          background: var(--bg-surface-elevated);
          border-radius: var(--radius-2xl);
          max-width: 820px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: var(--shadow-hover), 0 25px 50px -12px rgba(125, 86, 45, 0.25);
          border: 1px solid var(--color-border-soft);
          animation: modalPopIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .modal-close-btn {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(254, 250, 224, 0.9);
          border: 1px solid var(--color-border-soft);
          font-size: 1.1rem;
          font-weight: bold;
          color: var(--color-text-taupe);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
          z-index: 10;
        }

        .modal-close-btn:hover {
          background: var(--color-primary);
          color: #ffffff;
          transform: rotate(90deg) scale(1.1);
        }

        .modal-body-layout {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 2rem;
          padding: 2rem;
        }

        /* Image Column */
        .modal-image-col {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .modal-image-wrapper {
          position: relative;
          width: 100%;
          height: 280px;
          border-radius: var(--radius-xl);
          overflow: hidden;
          background: var(--bg-surface-subtle);
          box-shadow: var(--shadow-md);
        }

        .modal-cat-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .modal-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--bg-surface-subtle), var(--color-primary-subtle));
        }

        .status-badge-overlay {
          position: absolute;
          bottom: 12px;
          left: 12px;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-pill);
          font-family: var(--font-heading);
          font-size: 0.8rem;
          font-weight: 700;
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }

        .status-badge-overlay.available {
          background: var(--color-matcha-bg);
          color: var(--color-matcha-dark);
          border: 1px solid var(--color-matcha);
        }

        .status-badge-overlay.reserved {
          background: #fff3e6;
          color: #b26829;
          border: 1px solid #fed2a4;
        }

        .modal-quick-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
        }

        .stat-pill {
          background: var(--bg-surface);
          border: 1px solid var(--color-border-subtle);
          border-radius: var(--radius-md);
          padding: 0.6rem 0.4rem;
          text-align: center;
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.72rem;
          text-transform: uppercase;
          color: var(--color-cafe);
          font-weight: 600;
        }

        .stat-value {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--color-text-main);
        }

        /* Details Column */
        .modal-info-col {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .cat-title-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.35rem;
        }

        .modal-cat-name {
          font-size: 2rem;
          color: var(--color-text-main);
        }

        .modal-cat-emoji {
          font-size: 1.8rem;
        }

        .modal-cat-desc {
          font-size: 0.98rem;
          color: var(--color-text-taupe);
          line-height: 1.5;
        }

        .modal-section-title {
          font-size: 0.95rem;
          color: var(--color-cafe);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .personality-tags-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .story-box {
          background: var(--bg-surface);
          padding: 0.9rem 1.1rem;
          border-radius: var(--radius-lg);
          border-left: 4px solid var(--color-primary);
        }

        .modal-story-text {
          font-size: 0.92rem;
          font-style: italic;
          color: var(--color-text-taupe);
        }

        .modal-facts-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }

        .fact-item {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          font-size: 0.88rem;
        }

        .fact-icon {
          font-size: 1.2rem;
          line-height: 1;
        }

        .fact-title {
          display: block;
          font-weight: 600;
          color: var(--color-text-main);
          font-size: 0.82rem;
        }

        .fact-desc {
          font-size: 0.84rem;
          color: var(--color-text-taupe);
          line-height: 1.3;
        }

        .full-width-btn {
          width: 100%;
          justify-content: center;
        }

        .reserved-notice {
          background: #fff8f0;
          border: 1px dashed #fed2a4;
          border-radius: var(--radius-lg);
          padding: 0.85rem 1rem;
          font-size: 0.9rem;
          color: #b26829;
          text-align: center;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalPopIn {
          from { opacity: 0; transform: scale(0.92) translateY(15px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        @media (max-width: 768px) {
          .modal-body-layout {
            grid-template-columns: 1fr;
            gap: 1.25rem;
            padding: 1.5rem;
          }
          .modal-image-wrapper {
            height: 220px;
          }
          .modal-cat-name {
            font-size: 1.6rem;
          }
          .modal-facts-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
