import { useState, useEffect } from 'react';

/**
 * Navbar Component
 * Glassmorphic navigation bar with scroll detection, responsive mobile menu,
 * cute badge indicators and smooth tab switching.
 */
export default function Navbar({ activePage, setActivePage, availableCatsCount = 6 }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Inicio', icon: '🏠' },
    { id: 'cats', label: 'Gatitos', icon: '🐱', badge: availableCatsCount },
    { id: 'adopt', label: 'Adoptar', icon: '💖' },
    { id: 'menu', label: 'Menú', icon: '🧁' },
    { id: 'about', label: 'Sobre Nosotros', icon: '✨' }
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand Logo */}
        <button 
          className="brand-logo" 
          onClick={() => handleNavClick('home')}
          aria-label="Miau & Muffin Inicio"
        >
          <div className="logo-icon-wrapper">
            <span className="logo-emoji">🐱</span>
            <span className="logo-sparkle">✨</span>
          </div>
          <div className="brand-text">
            <span className="brand-title">Miau & Muffin</span>
            <span className="brand-subtitle">Cat Café & Adopciones</span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Navegación principal">
          <ul className="nav-list">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`nav-link-btn ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span>{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="nav-badge" title={`${item.badge} gatitos disponibles`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Quick CTA Action & Mobile Toggle */}
        <div className="nav-actions">
          <button 
            className="btn btn-primary btn-sm btn-pill nav-cta"
            onClick={() => handleNavClick('adopt')}
          >
            <span>Quiero Adoptar</span>
            <span className="cta-paw">🐾</span>
          </button>

          <button
            className={`mobile-toggle-btn ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu-drawer ${mobileMenuOpen ? 'show' : ''}`}>
        <div className="mobile-menu-inner">
          <ul className="mobile-nav-list">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                  >
                    <span className="mobile-nav-icon">{item.icon}</span>
                    <span className="mobile-nav-label">{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="nav-badge mobile-badge">
                        {item.badge} disponibles
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mobile-drawer-footer">
            <button
              className="btn btn-primary btn-pill full-width"
              onClick={() => handleNavClick('adopt')}
            >
              🐾 Formulario de Adopción
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: rgba(254, 250, 224, 0.85);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(217, 193, 190, 0.35);
          transition: all var(--transition-normal);
          height: 4.75rem;
          display: flex;
          align-items: center;
        }

        .navbar-header.scrolled {
          background: rgba(254, 250, 224, 0.95);
          border-bottom-color: var(--color-border-soft);
          box-shadow: 0 4px 20px -2px rgba(244, 151, 142, 0.2), 0 2px 6px rgba(125, 86, 45, 0.05);
          height: 4.25rem;
        }

        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        /* Brand styling */
        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          padding: 0.25rem;
          border-radius: var(--radius-lg);
          transition: transform var(--transition-bounce);
        }

        .brand-logo:hover {
          transform: scale(1.03);
        }

        .logo-icon-wrapper {
          position: relative;
          width: 2.85rem;
          height: 2.85rem;
          background: linear-gradient(135deg, var(--color-secondary-light), var(--color-primary));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          box-shadow: 0 4px 12px rgba(244, 151, 142, 0.35);
        }

        .logo-sparkle {
          position: absolute;
          top: -3px;
          right: -3px;
          font-size: 0.8rem;
          animation: floatSlow 3s infinite ease-in-out;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.35rem;
          color: var(--color-text-main);
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .brand-subtitle {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--color-cafe);
          letter-spacing: 0.03em;
        }

        /* Desktop Nav */
        .desktop-nav {
          display: block;
        }

        .nav-list {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          list-style: none;
          background: rgba(255, 255, 255, 0.7);
          padding: 0.35rem 0.5rem;
          border-radius: var(--radius-pill);
          border: 1px solid var(--color-border-subtle);
          box-shadow: var(--shadow-sm);
        }

        .nav-link-btn {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: transparent;
          border: none;
          padding: 0.5rem 1.1rem;
          border-radius: var(--radius-pill);
          font-family: var(--font-heading);
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--color-text-taupe);
          cursor: pointer;
          transition: all var(--transition-fast);
          position: relative;
        }

        .nav-link-btn:hover {
          color: var(--color-primary-dark);
          background: rgba(244, 151, 142, 0.12);
        }

        .nav-link-btn.active {
          background: var(--color-primary);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(244, 151, 142, 0.35);
        }

        .nav-link-btn.active .nav-badge {
          background: #ffffff;
          color: var(--color-primary-dark);
        }

        .nav-icon {
          font-size: 1rem;
        }

        .nav-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 1.25rem;
          height: 1.25rem;
          padding: 0 0.35rem;
          background: var(--color-matcha-bg);
          color: var(--color-matcha-dark);
          font-size: 0.72rem;
          font-weight: 700;
          border-radius: var(--radius-pill);
          border: 1px solid rgba(168, 177, 140, 0.4);
          transition: all var(--transition-fast);
        }

        /* Actions */
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .nav-cta {
          gap: 0.4rem;
        }

        .cta-paw {
          display: inline-block;
          transition: transform var(--transition-fast);
        }

        .nav-cta:hover .cta-paw {
          transform: rotate(15deg) scale(1.15);
        }

        /* Mobile Hamburger */
        .mobile-toggle-btn {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          width: 42px;
          height: 42px;
          background: #ffffff;
          border: 1px solid var(--color-border-soft);
          border-radius: 50%;
          cursor: pointer;
          transition: all var(--transition-fast);
          padding: 0;
        }

        .mobile-toggle-btn .bar {
          width: 20px;
          height: 2.5px;
          background-color: var(--color-text-main);
          border-radius: 2px;
          transition: all 0.25s ease-in-out;
        }

        .mobile-toggle-btn.open .bar:nth-child(1) {
          transform: translateY(7.5px) rotate(45deg);
        }
        .mobile-toggle-btn.open .bar:nth-child(2) {
          opacity: 0;
        }
        .mobile-toggle-btn.open .bar:nth-child(3) {
          transform: translateY(-7.5px) rotate(-45deg);
        }

        /* Mobile Menu Drawer */
        .mobile-menu-drawer {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: rgba(254, 250, 224, 0.98);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 2px solid var(--color-secondary);
          box-shadow: 0 16px 30px rgba(125, 86, 45, 0.1);
          transform: translateY(-10px);
          opacity: 0;
          pointer-events: none;
          transition: all 0.28s ease-out;
        }

        .mobile-menu-drawer.show {
          transform: translateY(0);
          opacity: 1;
          pointer-events: auto;
        }

        .mobile-menu-inner {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .mobile-nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          width: 100%;
          padding: 0.85rem 1.25rem;
          border: 1px solid var(--color-border-subtle);
          border-radius: var(--radius-lg);
          background: #ffffff;
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--color-text-main);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .mobile-nav-link.active {
          background: var(--color-primary);
          color: #ffffff;
          border-color: var(--color-primary-dark);
        }

        .mobile-badge {
          margin-left: auto;
          font-size: 0.78rem;
          padding: 0.2rem 0.6rem;
        }

        .full-width {
          width: 100%;
        }

        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }
          .mobile-toggle-btn {
            display: flex;
          }
          .mobile-menu-drawer {
            display: block;
          }
          .nav-cta {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
