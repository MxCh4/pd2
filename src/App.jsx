import { useState } from 'react';
import Header from './components/Header';
import AboutSection from './components/AboutSection';
import ArtistsSection from './components/ArtistsSection';
import ConcertsSection from './components/ConcertsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {

  const [darkMode, setDarkMode] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  const onToggleMenu = () => {
    setMenuOpen((prevMenuOpen) => !prevMenuOpen);
  };

  const onToggleTheme = () => {
    setDarkMode((prevDarkMode) => !prevDarkMode);
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Header
        darkMode={darkMode}
        menuOpen={menuOpen}
        onToggleMenu={onToggleMenu}
        onToggleTheme={onToggleTheme}
      />

      <main className="main-content">
        <AboutSection />
        <ArtistsSection />
        <ConcertsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
