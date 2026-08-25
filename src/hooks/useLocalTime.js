import { useState, useEffect } from 'react';

export function useLocalTime(timeZone = 'America/Los_Angeles') {
  const [timeString, setTimeString] = useState('');
  const [utcOffset, setUtcOffset] = useState('PST');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
        setTimeString(formatter.format(now));
      } catch (err) {
        // Fallback to local time if timezone identifier fails
        const now = new Date();
        setTimeString(now.toLocaleTimeString('en-US', { hour12: false }));
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, [timeZone]);

  return { timeString, utcOffset };
}
