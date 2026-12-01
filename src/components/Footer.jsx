function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <h2>Forum Muzyczne</h2>

        <p>
          Polskie gwiazdy rocka lat 80. Muzyka, która
          pozostaje z nami na pokolenia.
        </p>

        <nav className="footer-navigation" aria-label="Nawigacja w stopce">
          <a href="#about">O stronie</a>
          <a href="#artists">Wykonawcy</a>
          <a href="#koncerty">Koncerty</a>
          <a href="#contact">Kontakt</a>
        </nav>

        <p className="footer-copyright">
          &copy; {currentYear} Forum Muzyczne. Projekt edukacyjny.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
