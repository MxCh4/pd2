function ArtistCard({ artist, isSelected, onClick }) {
  return (
    <button
      className={`artist-card${isSelected ? ' selected' : ''}`}
      type="button"
      aria-label={artist.name}
      aria-pressed={isSelected}
      onClick={onClick}
    >
      <img src={artist.image} alt={artist.name} loading="lazy" />
    </button>
  );
}

export default ArtistCard;