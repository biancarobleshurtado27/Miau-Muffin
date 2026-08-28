import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import { menuCategories, productsData } from '../data/products';

/**
 * Menu Page
 * Interactive coffee, pastries and cat treats menu with category filters,
 * dietary pills, and quick order simulation.
 */
export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [cartItems, setCartItems] = useState([]);
  const [lastAdded, setLastAdded] = useState(null);

  const filteredProducts = activeCategory === 'todos'
    ? productsData
    : productsData.filter(p => p.category === activeCategory);

  const handleAddToCart = (product) => {
    setCartItems(prev => [...prev, product]);
    setLastAdded(product);
    setTimeout(() => {
      setLastAdded(null);
    }, 2800);
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="menu-page page-wrapper">
      <div className="container">
        {/* Page Header */}
        <SectionTitle
          tag="Nuestra Carta"
          title="Menú Artesanal & Delicias Felinas"
          subtitle="Café de tueste local, repostería horneada cada mañana y golosinas seguras para consentir a los gatitos."
        />

        {/* Category Tabs */}
        <div className="menu-categories-bar">
          <div className="categories-pill-list">
            {menuCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`btn btn-pill category-btn ${isSelected ? 'active' : 'btn-secondary'}`}
                  role="tab"
                  aria-selected={isSelected}
                >
                  <span className="cat-icon">{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid-3 products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {/* Cafe Notice Box */}
        <div className="menu-info-box card-cozy">
          <div className="menu-info-icon">🌱</div>
          <div className="menu-info-text">
            <h4>Compromiso de Calidad & Bienestar</h4>
            <p>
              Todos nuestros productos para consumo humano son preparados en una cocina completamente aislada e higiénica. 
              Los <strong>Especiales Gatunos</strong> han sido formulados y supervisados por nuestro equipo veterinario para garantizar su digestión perfecta.
            </p>
          </div>
        </div>

        {/* Simulated Floating Cart Toast */}
        {lastAdded && (
          <div className="cart-floating-toast" role="status">
            <span className="toast-emoji">🧁</span>
            <div className="toast-content">
              <strong>¡{lastAdded.name} añadido a tu mesa!</strong>
              <p>{cartItems.length} {cartItems.length === 1 ? 'producto' : 'productos'} • Total estimado: {totalPrice.toFixed(2)} €</p>
            </div>
            <span className="toast-paw">🐾</span>
          </div>
        )}
      </div>

      <style>{`
        .menu-page {
          padding: 2rem 0 4rem 0;
        }

        .menu-categories-bar {
          display: flex;
          justify-content: center;
          margin-bottom: 2.75rem;
        }

        .categories-pill-list {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.65rem;
          background: rgba(255, 255, 255, 0.7);
          padding: 0.6rem;
          border-radius: var(--radius-pill);
          border: 1px solid var(--color-border-subtle);
          backdrop-filter: blur(10px);
        }

        .category-btn {
          padding: 0.55rem 1.25rem;
          font-size: 0.92rem;
        }

        .category-btn.active {
          background-color: var(--color-primary);
          color: #ffffff;
          box-shadow: var(--shadow-md);
        }

        .products-grid {
          margin-bottom: 4rem;
        }

        .menu-info-box {
          display: flex;
          align-items: flex-start;
          gap: 1.5rem;
          padding: 2rem;
          background: #ffffff;
          border-left: 5px solid var(--color-matcha);
          max-width: 900px;
          margin: 0 auto;
        }

        .menu-info-icon {
          font-size: 2.2rem;
          background: var(--color-matcha-bg);
          width: 52px;
          height: 52px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .menu-info-text h4 {
          font-size: 1.2rem;
          color: var(--color-text-main);
          margin-bottom: 0.4rem;
        }

        .menu-info-text p {
          font-size: 0.92rem;
          color: var(--color-text-taupe);
          line-height: 1.55;
        }

        /* Cart Floating Toast */
        .cart-floating-toast {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background: #ffffff;
          border: 2px solid var(--color-primary);
          border-radius: var(--radius-xl);
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: var(--shadow-hover), 0 10px 25px rgba(244, 151, 142, 0.35);
          z-index: 999;
          animation: toastSlideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .toast-emoji {
          font-size: 1.8rem;
        }

        .toast-content strong {
          display: block;
          font-size: 0.92rem;
          color: var(--color-text-main);
        }

        .toast-content p {
          font-size: 0.8rem;
          color: var(--color-cafe);
          margin: 0;
        }

        .toast-paw {
          font-size: 1.2rem;
          animation: pawWiggle 1s infinite;
        }

        @keyframes toastSlideUp {
          from {
            transform: translateY(40px) scale(0.9);
            opacity: 0;
          }
          to {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }

        @media (max-width: 600px) {
          .categories-pill-list {
            border-radius: var(--radius-xl);
          }
          .cart-floating-toast {
            left: 1rem;
            right: 1rem;
            bottom: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
