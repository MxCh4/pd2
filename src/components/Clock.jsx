import { useEffect, useState } from 'react';

function Clock() {
  const [currentTime, setCurrentTime] = useState(null);

  useEffect(() => {
    function updateCurrentTime() {
      setCurrentTime(new Date());
    }

    updateCurrentTime();
    const intervalId = setInterval(updateCurrentTime, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <p className="clock" aria-live="off">
      {currentTime
        ? currentTime.toLocaleString('pl-PL', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })
        : 'Ładowanie czasu…'}
    </p>
  );
}

export default Clock;