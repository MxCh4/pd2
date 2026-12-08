import { useState } from 'react';
import concerts from '../data/concerts';
import Clock from './Clock';
import ConcertTable from './ConcertTable';

function ConcertsSection() {
  const [filter, setFilter] = useState('all');
  const artists = [...new Set(concerts.map((concert) => concert.artist))];
  const filteredConcerts =
    filter === 'all'
      ? concerts
      : concerts.filter((concert) => concert.artist === filter);

  return (
    <section className="concerts-section" id="koncerty" aria-labelledby="concerts-title">
      <h2 id="concerts-title">Koncerty</h2>
      <Clock />
      <div className="concert-filter">
        <label htmlFor="concert-artist-filter">Wykonawca:</label>
        <select
          id="concert-artist-filter"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">Wszyscy</option>
          {artists.map((artist) => (
            <option key={artist} value={artist}>
              {artist}
            </option>
          ))}
        </select>
      </div>
      {filteredConcerts.length > 0 ? (
        <ConcertTable concerts={filteredConcerts} />
      ) : (
        <p role="status">Brak koncertów dla wybranego wykonawcy.</p>
      )}
    </section>
  );
}

export default ConcertsSection;