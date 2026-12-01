import Navigation from './Navigation';
import ThemeToggle from './ThemeToggle';

function Header({
  darkMode,
  menuOpen,
  onToggleMenu,
  onToggleTheme,
}) {
  const onLinkClick = () => {
    if (menuOpen) {
      onToggleMenu();
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <a href="#" className="logo">
          Forum Muzyczne
        </a>

        <Navigation
          menuOpen={menuOpen}
          onLinkClick={onLinkClick}
        />

        <div className="header-actions">
          <ThemeToggle
            darkMode={darkMode}
            onToggle={onToggleTheme}
          />

          <button
            className="hamburger"
            onClick={onToggleMenu}
            aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
