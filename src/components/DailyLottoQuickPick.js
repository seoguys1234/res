import React, { useState } from "react";

const QuickPick = () => {
  const [quickPickNumbers, setQuickPickNumbers] = useState([]);

  const generateQuickPick = () => {
    const newNumbers = [];

    // Generate 5 random numbers between 1 and 36
    for (let i = 0; i < 5; i++) {
      const randomNumber = Math.floor(Math.random() * 36) + 1;
      newNumbers.push(randomNumber);
    }

    setQuickPickNumbers(newNumbers);
  };

  return (
    <div><center>
      <h2>Quick Pick Numbers</h2>
      <button onClick={generateQuickPick}>Generate Numbers</button>

      {quickPickNumbers.length > 0 && (
        <div>
          <p className="mKlsc56">Generated Numbers: {quickPickNumbers.join(", ")}</p>
        </div>
      )}
    </center></div>
  );
};

export default QuickPick;
