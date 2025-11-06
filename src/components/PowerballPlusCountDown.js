import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const PowerballPlusCountDown = () => {
  const [timeLeft, setTimeLeft] = useState('');
  const [nextDrawInfo, setNextDrawInfo] = useState('');

  const getTimeLeft = () => {
    const now = new Date();
    const zaTime = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Johannesburg' }));

    let targetDay = zaTime.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const targetTime = new Date(zaTime);

    // Determine the next draw day (Tuesday or Friday)
    if ((targetDay === 2 && zaTime.getHours() >= 21) || targetDay === 5) {
      // It's Tuesday after 9:30 PM or Friday, set target day to Friday or next Tuesday
      targetDay = (targetDay === 2) ? 5 : 2;
    } else if (targetDay < 2 || targetDay === 4) {
      targetDay = 2; // Next draw is Tuesday
    } else if (targetDay < 5) {
      targetDay = 5; // Next draw is Friday
    }

    // Prepare the next draw info
    const drawDate = new Date(targetTime);
    drawDate.setDate(drawDate.getDate() + ((targetDay - zaTime.getDay() + 7) % 7));
    drawDate.setHours(21, 30, 0, 0); // 9:30 PM on target day

    // Set upcoming draw info
    const drawDayName = targetDay === 2 ? 'Tuesday' : 'Friday';
    const drawDateString = drawDate.toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' });
    setNextDrawInfo(`Upcoming Draw: ${drawDayName}, ${drawDateString} at 21:30`);

    const difference = drawDate - zaTime;

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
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
    <div className="timer">
      <div className="container text-center mt-5">
        <h3 className="text-center">Countdown to Next Powerball Plus Draw</h3>
        <p>Get ready for the excitement! The countdown to the next Powerball Plus draw is underway, bringing you one step closer to your chance to win big.</p>

        <div className="alert alert-info" style={{ fontSize: '2rem' }}>
          {timeLeft}
        </div>
        <p className="green">{nextDrawInfo}</p>
      </div>
    </div>
  );
};

export default PowerballPlusCountDown;
