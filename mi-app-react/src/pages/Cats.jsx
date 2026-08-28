import { useState, useMemo } from 'react';
import SectionTitle from '../components/SectionTitle';
import CatCard from '../components/CatCard';
import { catsData } from '../data/cats';

/**
 * Cats Page
 * Interactive catalog with status filtering (Todos / Disponibles / Reservados),
 * search input by name/trait, and animated cat cards.
 */
export default function Cats({ onSelectCat }) {
  const [activeFilter, setActiveFilter] = useState('todos'); // todos | disponible | reservado
  const [searchTerm, setSearchTerm] = useState('');

  const filterOptions = [
    { id: 'todos', label: 'Todos los Michis', icon: '🐱', count: catsData.length },
    { id: 'disponible', label: 'Disponibles', icon: '🌿', count: catsData.filter(c => c.status === 'disponible').length },
    { id: 'reservado', label: 'Reservados', icon: '🧡', count: catsData.filter(c => c.status === 'reservado').length }
  ];

  // Filtered list
  const filteredCats = useMemo(() => {
    return catsData.filter((cat) => {
      // Status filter
      const matchesStatus = activeFilter === 'todos' || cat.status === activeFilter;

      // Search term
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch = !term || 
        cat.name.toLowerCase().includes(term) ||
        cat.breed.toLowerCase().includes(term) ||
        cat.personality.some(p => p.toLowerCase().includes(term));

      return matchesStatus && matchesSearch;
    });
  }, [activeFilter, searchTerm]);

  return (
    <div className="cats-page page-wrapper">
      <div className="container">
        {/* Page Header */}
        <SectionTitle
          tag="Nuestra Familia Felina"
          title="Conoce a Nuestros Gatitos"
          subtitle="Cada uno de ellos espera un hogar lleno de cariño. Haz clic en cualquiera de las tarjetas para conocer su historia completa y solicitar su adopción."
        />

        {/* Filter Controls & Search */}
        <div className="cats-controls-bar">
          <div className="filter-pills-group" role="tablist">
            {filterOptions.map((opt) => {
              const isSelected = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setActiveFilter(opt.id)}
                  className={`btn btn-pill filter-pill ${isSelected ? 'active' : 'btn-secondary'}`}
                  role="tab"
                  aria-selected={isSelected}
                >
                  <span>{opt.icon}</span>
                  <span>{opt.label}</span>
                  <span className="pill-counter">{opt.count}</span>
                </button>
              );
            })}
          </div>

          <div className="search-box-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="cat-search-input"
              placeholder="Buscar por nombre o personalidad (ej. dormilona, curiosa)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                className="clear-search-btn"
                onClick={() => setSearchTerm('')}
                aria-label="Borrar búsqueda"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Active Results Summary */}
        <div className="results-status-text">
          <span>Mostrando <strong>{filteredCats.length}</strong> de {catsData.length} gatitos</span>
          {searchTerm && <span> para "{searchTerm}"</span>}
        </div>

        {/* Cats Grid */}
        {filteredCats.length > 0 ? (
          <div className="grid-3 cats-grid">
            {filteredCats.map((cat) => (
              <CatCard
                key={cat.id}
                cat={cat}
                onSelectCat={onSelectCat}
              />
            ))}
          </div>
        ) : (
          <div className="empty-results-box card-cozy">
            <span className="empty-emoji">😿</span>
            <h3>No encontramos ningún michi con esos criterios</h3>
            <p>Intenta buscando con otra palabra o restableciendo los filtros.</p>
            <button 
              className="btn btn-primary btn-pill"
              onClick={() => {
                setActiveFilter('todos');
                setSearchTerm('');
              }}
            >
              Ver todos los gatitos 🐾
            </button>
          </div>
        )}
      </div>

      <style>{`
        .cats-page {
          padding: 2rem 0 4rem 0;
        }

        .cats-controls-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.25rem;
          margin-bottom: 2rem;
          background: rgba(255, 255, 255, 0.7);
          padding: 1.25rem;
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border-subtle);
          backdrop-filter: blur(8px);
        }

        .filter-pills-group {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }

        .filter-pill {
          padding: 0.55rem 1.1rem;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }

        .filter-pill.active {
          background-color: var(--color-primary);
          color: #ffffff;
          box-shadow: var(--shadow-md);
        }

        .pill-counter {
          background: rgba(0, 0, 0, 0.08);
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-pill);
          font-size: 0.75rem;
          font-weight: 700;
        }

        .filter-pill.active .pill-counter {
          background: rgba(255, 255, 255, 0.3);
          color: #ffffff;
        }

        .search-box-wrapper {
          position: relative;
          min-width: 320px;
          flex: 1;
          max-width: 450px;
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.95rem;
          color: var(--color-text-light);
          pointer-events: none;
        }

        .cat-search-input {
          width: 100%;
          padding: 0.65rem 2.4rem 0.65rem 2.5rem;
          border-radius: var(--radius-pill);
          border: 1.5px solid var(--color-border-soft);
          background: #ffffff;
          font-size: 0.9rem;
          outline: none;
          transition: all var(--transition-fast);
        }

        .cat-search-input:focus {
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(244, 151, 142, 0.2);
        }

        .clear-search-btn {
          position: absolute;
          right: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          background: var(--bg-surface-subtle);
          border: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          color: var(--color-text-taupe);
          cursor: pointer;
        }

        .results-status-text {
          font-size: 0.9rem;
          color: var(--color-cafe);
          margin-bottom: 1.5rem;
          padding-left: 0.25rem;
        }

        .cats-grid {
          margin-bottom: 3rem;
        }

        .empty-results-box {
          text-align: center;
          padding: 3.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          background: #ffffff;
        }

        .empty-emoji {
          font-size: 3.5rem;
        }

        .empty-results-box h3 {
          font-size: 1.4rem;
          color: var(--color-text-main);
        }

        .empty-results-box p {
          max-width: 450px;
          color: var(--color-text-taupe);
        }

        @media (max-width: 768px) {
          .cats-controls-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .search-box-wrapper {
            min-width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
