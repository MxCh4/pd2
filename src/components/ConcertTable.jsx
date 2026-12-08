function ConcertTable({ concerts }) {
  return (
    <div className="concert-table-wrapper">
      <table className="concert-table">
        <thead>
          <tr>
            <th scope="col">Data</th>
            <th scope="col">Wykonawca</th>
            <th scope="col">Miasto</th>
            <th scope="col">Miejsce</th>
          </tr>
        </thead>
        <tbody>
          {concerts.map((concert) => (
            <tr key={concert.id}>
              <td>
                <time dateTime={concert.date}>
                  {new Date(`${concert.date}T00:00:00`).toLocaleDateString('pl-PL')}
                </time>
              </td>
              <td>{concert.artist}</td>
              <td>{concert.city}</td>
              <td>{concert.venue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ConcertTable;