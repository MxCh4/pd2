function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      aria-label={darkMode ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'}
      title={darkMode ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'}
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
}

export default ThemeToggle;
