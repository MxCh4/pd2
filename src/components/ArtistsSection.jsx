import { useEffect, useState } from 'react';
import artists from '../data/artists';
import ArtistCard from './ArtistCard';
import ArtistDetail from './ArtistDetail';

function getArtistFromHash(hash) {
  const artistId = hash.startsWith('#artist-') ? hash.slice('#artist-'.length) : '';
  return artists.find((artist) => artist.id === artistId) ?? artists[0];
}

function ArtistsSection() {
  const [selectedArtist, setSelectedArtist] = useState(() =>
    getArtistFromHash(window.location.hash)
  );

  useEffect(() => {
    function handleHashChange() {
      setSelectedArtist(getArtistFromHash(window.location.hash));
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  function handleArtistSelect(artist) {
    setSelectedArtist(artist);
    window.location.hash = `artist-${artist.id}`;
  }

  return (
    <section className="artists-section" id="artists" aria-labelledby="artists-title">
      <h2 id="artists-title">Wykonawcy</h2>
      <div className="artists-layout">
        <div className="artist-grid">
          {artists.map((artist) => (
            <ArtistCard
              key={artist.id}
              artist={artist}
              isSelected={selectedArtist.id === artist.id}
              onClick={() => handleArtistSelect(artist)}
            />
          ))}
        </div>
        <ArtistDetail artist={selectedArtist} />
      </div>
    </section>
  );
}

export default ArtistsSection;