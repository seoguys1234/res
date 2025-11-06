import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const ZaLottoPlus2CountDown = () => {
  const [timeLeft, setTimeLeft] = useState('');
  const [nextDrawInfo, setNextDrawInfo] = useState('');

  const getTimeLeft = () => {
    const now = new Date();
    const zaTime = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Johannesburg" }));

    const targetTime = new Date(zaTime);

    // Get the day of the week (0=Sunday, 1=Monday, ..., 6=Saturday)
    let dayOfWeek = zaTime.getDay();

    // Set the target time to the upcoming Wednesday or Saturday at 9:30 PM
    if (dayOfWeek === 3 && zaTime.getHours() < 21) {
      // It's Wednesday and before 9:30 PM, so use today as the draw day
      targetTime.setDate(targetTime.getDate());
    } else if (dayOfWeek === 6 && zaTime.getHours() < 21) {
      // It's Saturday and before 9:30 PM, so use today as the draw day
      targetTime.setDate(targetTime.getDate());
    } else {
      // Otherwise, find the next Wednesday or Saturday
      if (dayOfWeek > 3) {
        // If the day is after Wednesday, find the next Saturday
        targetTime.setDate(targetTime.getDate() + ((6 - dayOfWeek) % 7));
      } else {
        // Otherwise, find the next Wednesday
        targetTime.setDate(targetTime.getDate() + ((3 - dayOfWeek + 7) % 7));
      }
    }

    // Set the target time to 9:30 PM
    targetTime.setHours(21, 30, 0, 0);

    const difference = targetTime - zaTime;

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);

      // Display whether the next draw is on Wednesday or Saturday
      const drawDayName = targetTime.getDay() === 3 ? 'Wednesday' : 'Saturday';
      const drawDateString = targetTime.toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' });
      setNextDrawInfo(`Upcoming Draw: ${drawDayName}, ${drawDateString} at 21:30`);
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
        <h3 className="text-center">Countdown to the Next Lotto Plus 2 Draw</h3>
        <p>Anticipation is building! The countdown for the upcoming Lotto Plus 2 draw has started, bringing you closer to your chance for a significant win.</p>


        <div className="alert alert-info" style={{ fontSize: '2rem' }}>
          {timeLeft}
        </div>
        <p className="green">{nextDrawInfo}</p>
      </div>
    </div>
  );
};

export default ZaLottoPlus2CountDown;
