import { useState } from 'react';

/**
 * ProductCard Component
 * Displays cafe item (coffee, pastry, special treats) with dietary tags,
 * price highlighted in primary color, and interactive order simulation.
 */
export default function ProductCard({ product, onAddToCart }) {
  const [imgLoaded, setImgLoaded] = useState(true);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleOrder = () => {
    setAddedAnimation(true);
    if (onAddToCart) {
      onAddToCart(product);
    }
    setTimeout(() => {
      setAddedAnimation(false);
    }, 1200);
  };

  return (
    <article className="card-cozy product-card">
      <div className="product-img-wrapper">
        {imgLoaded ? (
          <img 
            src={product.image} 
            alt={product.name} 
            className="product-img"
            loading="lazy"
            onError={() => setImgLoaded(false)}
          />
        ) : (
          <div className="product-fallback">
            <span className="product-emoji">{product.emoji}</span>
          </div>
        )}

        {product.badge && (
          <span className="badge badge-primary product-badge">
            ✨ {product.badge}
          </span>
        )}

        <div className="product-emoji-icon">
          {product.emoji}
        </div>
      </div>

      <div className="product-body">
        <div className="product-header">
          <h3 className="product-name">{product.name}</h3>
          <span className="product-price">
            {product.price.toFixed(2)} {product.currency}
          </span>
        </div>

        <p className="product-desc">{product.description}</p>

        {product.ingredients && (
          <div className="product-ingredients">
            <span className="ingredients-label">Ingredientes:</span> {product.ingredients}
          </div>
        )}

        {/* Dietary Tags */}
        <div className="product-dietary-row">
          {product.dietary && product.dietary.map((tag, idx) => (
            <span key={idx} className="badge badge-tag dietary-pill">
              🌱 {tag}
            </span>
          ))}
        </div>

        {/* Order Action Button */}
        <div className="product-footer">
          <button 
            className={`btn btn-pill btn-order ${addedAnimation ? 'btn-added' : 'btn-secondary'}`}
            onClick={handleOrder}
            aria-label={`Pedir ${product.name}`}
          >
            {addedAnimation ? (
              <>
                <span>¡Añadido con miau!</span>
                <span>🐾✨</span>
              </>
            ) : (
              <>
                <span>Pedir en mesa</span>
                <span>🧁</span>
              </>
            )}
          </button>
        </div>
      </div>

      <style>{`
        .product-card {
          display: flex;
          flex-direction: column;
          background: #ffffff;
          border: 1px solid var(--color-border-subtle);
          height: 100%;
        }

        .product-img-wrapper {
          position: relative;
          width: 100%;
          height: 200px;
          overflow: hidden;
          background: var(--bg-surface-subtle);
        }

        .product-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .product-img {
          transform: scale(1.08);
        }

        .product-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3.5rem;
          background: linear-gradient(135deg, var(--bg-surface), var(--color-tertiary-light));
        }

        .product-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 2;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .product-emoji-icon {
          position: absolute;
          bottom: 10px;
          right: 12px;
          font-size: 1.4rem;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(6px);
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .product-body {
          padding: 1.35rem;
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 0.75rem;
        }

        .product-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .product-name {
          font-size: 1.22rem;
          color: var(--color-text-main);
          font-weight: 700;
          line-height: 1.3;
        }

        .product-price {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--color-primary-dark);
          background: var(--color-primary-subtle);
          padding: 0.2rem 0.65rem;
          border-radius: var(--radius-pill);
          white-space: nowrap;
        }

        .product-desc {
          font-size: 0.88rem;
          color: var(--color-text-taupe);
          line-height: 1.45;
        }

        .product-ingredients {
          font-size: 0.78rem;
          color: var(--color-text-light);
          background: var(--bg-surface);
          padding: 0.4rem 0.65rem;
          border-radius: var(--radius-md);
          line-height: 1.4;
        }

        .ingredients-label {
          font-weight: 600;
          color: var(--color-cafe);
        }

        .product-dietary-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: auto;
        }

        .dietary-pill {
          font-size: 0.72rem;
          padding: 0.2rem 0.55rem;
          background: var(--color-matcha-bg);
          color: var(--color-matcha-dark);
          border-color: rgba(168, 177, 140, 0.4);
        }

        .product-footer {
          padding-top: 0.75rem;
          border-top: 1px solid var(--color-border-subtle);
          margin-top: 0.25rem;
        }

        .btn-order {
          width: 100%;
          font-size: 0.88rem;
          padding: 0.6rem 1rem;
        }

        .btn-added {
          background-color: var(--color-matcha);
          color: #ffffff;
          border-color: var(--color-matcha-dark);
          transform: scale(0.98);
        }
      `}</style>
    </article>
  );
}
