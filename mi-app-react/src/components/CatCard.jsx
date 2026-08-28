import { useState } from 'react';

/**
 * CatCard Component
 * Displays kitten preview with status badge, personality pills,
 * interactive favorite heart button, and click handler to view full profile.
 */
export default function CatCard({ cat, onSelectCat }) {
  const [isLiked, setIsLiked] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(true);

  const isAvailable = cat.status === 'disponible';

  const handleHeartClick = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  return (
    <article 
      className="card-cozy cat-card"
      onClick={() => onSelectCat(cat)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectCat(cat);
        }
      }}
      aria-label={`Ver perfil de ${cat.name}`}
    >
      {/* Card Image Area */}
      <div className="cat-card-img-wrapper">
        {imgLoaded ? (
          <img 
            src={cat.image} 
            alt={`Gatito ${cat.name}`} 
            className="cat-card-img"
            loading="lazy"
            onError={() => setImgLoaded(false)}
          />
        ) : (
          <div className="cat-card-fallback">
            <span className="fallback-emoji">{cat.emoji}</span>
          </div>
        )}

        {/* Status Badge */}
        <div className="cat-card-status-badge">
          <span className={`badge ${isAvailable ? 'badge-available' : 'badge-reserved'}`}>
            <span className="status-dot"></span>
            {isAvailable ? 'Disponible' : 'Reservado'}
          </span>
        </div>

        {/* Favorite Heart Button */}
        <button 
          className={`favorite-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleHeartClick}
          aria-label={isLiked ? 'Quitar de favoritos' : 'Añadir a favoritos'}
          title={isLiked ? 'Gatito favorito' : 'Marcar favorito'}
        >
          {isLiked ? '💖' : '🤍'}
        </button>

        {/* Age Floating Badge */}
        <div className="age-floating-tag">
          <span>🎂 {cat.age}</span>
        </div>
      </div>

      {/* Card Content Area */}
      <div className="cat-card-content">
        <div className="cat-card-header">
          <div className="cat-name-group">
            <h3 className="cat-name">{cat.name}</h3>
            <span className="cat-emoji">{cat.emoji}</span>
          </div>
          <span className="cat-breed-text">{cat.breed}</span>
        </div>

        <p className="cat-short-desc">
          {cat.description}
        </p>

        {/* Personality Tags */}
        <div className="cat-tags-container">
          {cat.personality.slice(0, 3).map((trait, idx) => (
            <span key={idx} className="badge badge-tag cat-pill-tag">
              {trait}
            </span>
          ))}
          {cat.personality.length > 3 && (
            <span className="badge badge-tag cat-pill-tag more-tag">
              +{cat.personality.length - 3}
            </span>
          )}
        </div>

        {/* Footer with action */}
        <div className="cat-card-footer">
          <span className="learn-more-link">
            <span>Conocer a {cat.name}</span>
            <span className="arrow-icon">→</span>
          </span>
          <button 
            className="btn btn-primary btn-sm btn-pill quick-adopt-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelectCat(cat);
            }}
          >
            Ver ficha 🐾
          </button>
        </div>
      </div>

      <style>{`
        .cat-card {
          cursor: pointer;
          display: flex;
          flex-direction: column;
          height: 100%;
          border: 1px solid var(--color-border-subtle);
          background: #ffffff;
        }

        .cat-card:focus-visible {
          outline: 3px solid var(--color-primary);
          outline-offset: 3px;
        }

        .cat-card-img-wrapper {
          position: relative;
          width: 100%;
          height: 230px;
          overflow: hidden;
          background: var(--bg-surface-subtle);
        }

        .cat-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .cat-card:hover .cat-card-img {
          transform: scale(1.06);
        }

        .cat-card-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          background: linear-gradient(135deg, var(--bg-surface), var(--color-secondary-light));
        }

        .cat-card-status-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 2;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: currentColor;
          display: inline-block;
          margin-right: 2px;
        }

        .favorite-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(6px);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.15rem;
          cursor: pointer;
          transition: all var(--transition-bounce);
          z-index: 2;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .favorite-btn:hover {
          transform: scale(1.18);
          background: #ffffff;
        }

        .favorite-btn.liked {
          animation: pulseGlow 1.5s infinite;
        }

        .age-floating-tag {
          position: absolute;
          bottom: 12px;
          right: 12px;
          background: rgba(29, 28, 13, 0.65);
          backdrop-filter: blur(6px);
          color: #ffffff;
          font-family: var(--font-heading);
          font-size: 0.76rem;
          font-weight: 600;
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-pill);
          z-index: 2;
        }

        .cat-card-content {
          padding: 1.4rem;
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 0.85rem;
        }

        .cat-card-header {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .cat-name-group {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cat-name {
          font-size: 1.45rem;
          color: var(--color-text-main);
          font-weight: 800;
        }

        .cat-emoji {
          font-size: 1.35rem;
        }

        .cat-breed-text {
          font-size: 0.82rem;
          color: var(--color-cafe);
          font-weight: 600;
        }

        .cat-short-desc {
          font-size: 0.9rem;
          color: var(--color-text-taupe);
          line-height: 1.45;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .cat-tags-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: auto;
          padding-top: 0.25rem;
        }

        .cat-pill-tag {
          font-size: 0.74rem;
          padding: 0.2rem 0.6rem;
        }

        .more-tag {
          font-weight: 700;
          color: var(--color-primary-dark);
        }

        .cat-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.9rem;
          margin-top: 0.4rem;
          border-top: 1px dashed var(--color-border-subtle);
        }

        .learn-more-link {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--font-heading);
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--color-primary-dark);
          transition: gap var(--transition-fast);
        }

        .cat-card:hover .learn-more-link {
          color: var(--color-primary);
        }

        .cat-card:hover .arrow-icon {
          transform: translateX(4px);
        }

        .arrow-icon {
          transition: transform var(--transition-fast);
        }

        .quick-adopt-btn {
          font-size: 0.8rem;
          padding: 0.4rem 0.85rem;
        }
      `}</style>
    </article>
  );
}
