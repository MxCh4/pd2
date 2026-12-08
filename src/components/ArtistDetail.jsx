function ArtistDetail({ artist }) {
  if (!artist) {
    return null;
  }

  return (
    <article className="artist-detail" aria-live="polite">
      <h3>{artist.name}</h3>
      <p className="artist-detail-genre">{artist.genre}</p>
      <p>{artist.description}</p>
      <p className="artist-detail-credit">
        Zdjęcie: {artist.credit}.{' '}
        <a href={artist.imageSource} target="_blank" rel="noreferrer">
          Źródło i licencja
        </a>
      </p>
    </article>
  );
}

export default ArtistDetail;