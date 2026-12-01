function Navigation({ menuOpen, onLinkClick }) {
  return (
    <nav 
    id="main-navigation"
    className={`navigation ${menuOpen ? 'open' : ''}`}>
      <a href="#about" onClick={onLinkClick}>
        O stronie
      </a>

      <a href="#artists" onClick={onLinkClick}>
        Wykonawcy
      </a>

      <a href="#koncerty" onClick={onLinkClick}>
        Koncerty
      </a>

      <a href="#contact" onClick={onLinkClick}>
        Kontakt
      </a>
    </nav>
  );
}

export default Navigation;
