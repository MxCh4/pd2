function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        
        <p className="footer-copyright">
         <p>© 2026 Michał Ladwiniec. Wszelkie prawa zastrzeżone.</p>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
