import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'gatsby';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState('');

  const getTimeLeft = () => {
    const now = new Date();
    const zaTime = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Johannesburg" }));

    // Set target time to today at 9:30 PM
    const targetTime = new Date(zaTime);
    targetTime.setHours(21, 30, 0, 0); // 9:30 PM

    // If the target time has already passed today, set it for tomorrow
    if (zaTime > targetTime) {
      targetTime.setDate(targetTime.getDate() + 1);
    }

    const difference = targetTime - zaTime;

    if (difference > 0) {
      const hours = Math.floor((difference % 86400000) / 3600000);
      const minutes = Math.floor((difference % 3600000) / 60000);
      const seconds = Math.floor((difference % 60000) / 1000);
      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    } else {
      setTimeLeft("Time's up!");
    }
  };

  useEffect(() => {
    const timerId = setInterval(() => {
      getTimeLeft();
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="timer"  >
      <div className="container text-center mt-5">
        <h3 className="text-center">Countdown to the Upcoming Daily Lotto Draw Results</h3>
        <p>
          The clock is ticking for the upcoming Daily Lotto draw, happening daily at 9:30 PM! Feel the anticipation build as we inch closer to your chance at a big win. Whether you're a regular player or an occasional participant, every moment brings us closer to the thrilling results!
</p>

        <div className="alert alert-info" style={{ fontSize: '2rem' }}>
          {timeLeft}
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
