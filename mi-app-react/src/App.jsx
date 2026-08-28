import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Background from './components/Background';
import Modal from './components/Modal';

import Home from './pages/Home';
import Cats from './pages/Cats';
import Adopt from './pages/Adopt';
import Menu from './pages/Menu';
import About from './pages/About';

import { catsData } from './data/cats';

/**
 * Main Application Component
 * Manages routing between pages, modal state for cat profiles,
 * and global theme/background atmosphere.
 */
function App() {
  const [activePage, setActivePage] = useState('home'); // home | cats | adopt | menu | about
  const [selectedCatModal, setSelectedCatModal] = useState(null);
  const [preselectedAdoptCat, setPreselectedAdoptCat] = useState(null);

  const availableCatsCount = catsData.filter(c => c.status === 'disponible').length;

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCatModal = (cat) => {
    setSelectedCatModal(cat);
  };

  const handleCloseCatModal = () => {
    setSelectedCatModal(null);
  };

  const handleAdoptFromModal = (cat) => {
    setPreselectedAdoptCat(cat);
    setActivePage('adopt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render current active page
  const renderCurrentPage = () => {
    switch (activePage) {
      case 'home':
        return <Home onNavigate={handleNavigate} onSelectCat={handleOpenCatModal} />;
      case 'cats':
        return <Cats onSelectCat={handleOpenCatModal} />;
      case 'adopt':
        return <Adopt preselectedCat={preselectedAdoptCat} />;
      case 'menu':
        return <Menu />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} onSelectCat={handleOpenCatModal} />;
    }
  };

  return (
    <div className="app-container">
      {/* Interactive Continuous Background */}
      <Background />

      {/* Glassmorphic Navbar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={handleNavigate} 
        availableCatsCount={availableCatsCount}
      />

      {/* Main Page Content */}
      <main className="main-content">
        {renderCurrentPage()}
      </main>

      {/* Cat Profile Modal */}
      <Modal
        isOpen={!!selectedCatModal}
        onClose={handleCloseCatModal}
        cat={selectedCatModal}
        onAdoptClick={handleAdoptFromModal}
      />

      {/* Cozy Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
