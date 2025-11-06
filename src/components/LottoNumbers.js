import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const LottoNumbersContainer = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Column = styled.div`
  flex: 1;
  padding: 16px;
  border: 1px solid #ccc;
`;

const NumberList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const NumberItem = styled.li`
  background-color: ${(props) => getColorForNumber(props.number)};
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;

`;

const GameList = styled.ul`
  list-style-type: none;
  padding: 0;
  cursor: pointer;
`;

const GameItem = styled.li`
  margin-bottom: 8px;
  padding: 8px;
  border-radius: 4px;
  background-color: ${(props) =>
    props.selected ? '#ff0000' : 'transparent'};
`;

const SelectedGame = styled.h3`
  font-size: 24px;
  margin-bottom: 16px;
`;

const getColorForNumber = (number) => {
  if (number >= 0 && number <= 10) {
    return 'red';
  } else if (number >= 11 && number <= 20) {
    return '#93930c';
  } else if (number >= 21 && number <= 30) {
    return 'blue';
  } else if (number >= 31 && number <= 40) {
    return 'purple';
  }
  return 'black'; // Default color if the number doesn't fall into any range
};

const lottoNumbers = {
  'Daily Lotto Results': [2, 3, 14, 17, 32],
  'Lotto Draw yest': [11, 14, 33, 35, 36],
  'Lotto Draw prev': [1, 9, 20, 22, 26],

  'Lotto Results': [9, 10, 15, 17, 35, 37, 4],
  'Lotto Plus yest': [12, 25, 29, 34, 41, 42, 27],
  'Lotto Plus prev': [19, 20, 28, 37, 49, 50, 48],

  'Powerball Results': [17, 21, 38, 48, 49, 15],
  'Powerball Plus yest': [6, 29, 30, 34, 38, 12],
  'Powerball Plus prev': [24, 27, 29, 34, 38, 16],
};

const LottoNumbers = () => {
  const [selectedGame, setSelectedGame] = useState('Daily Lotto Results');
  const [selectedGameResults, setSelectedGameResults] = useState([]);

  const handleGameSelect = (game) => {
    setSelectedGame(game);
    setSelectedGameResults([]); // Reset the selectedGameResults
  };

  useEffect(() => {
    // Update selected game results when the selected game changes
    setSelectedGameResults(lottoNumbers[selectedGame]);
  }, [selectedGame]);

  const renderResults = () => {
    switch (selectedGame) {
      case 'Daily Lotto Results':
      case 'Lotto Draw yest':
      case 'Lotto Draw prev':
        return (
          <>
            <p>Daily Lotto Results, 1 January, 2024</p>
            <NumberList>
              {selectedGameResults.map((number, index) => (
                <NumberItem
                  key={number}
                  number={number}
                  className={`lotto-number${index === selectedGameResults.length - 1 ? ' bonus-number' : ''}`}
                >
                  {number}
                  {index === selectedGameResults.length - 1 && (
                    <span className="star">&#9733;</span>
                  )}
                </NumberItem>
              ))}
            </NumberList>

            <p>Daily Lotto Results, 31 December, 2023</p>
            <NumberList>
              {/* Replace with actual yesterday's numbers for Lotto Draw */}
              {lottoNumbers['Lotto Draw yest'].map((number, index) => (
                <NumberItem
                  key={number}
                  number={number}
                  className={`lotto-number${index === lottoNumbers[selectedGame].length - 1 ? ' bonus-number' : ''}`}
                >
                  {number}
                  {index === lottoNumbers[selectedGame].length - 1 && (
                    <span className="star">&#9733;</span>
                  )}
                </NumberItem>
              ))}
            </NumberList>
            <p>Daily Lotto Results, 30 December, 2023</p>
            <NumberList>
              {selectedGameResults.map((number, index) => (
                <NumberItem
                  key={number}
                  number={number}
                  className={`lotto-number${index === selectedGameResults.length - 1 ? ' bonus-number' : ''}`}
                >
                  {number}
                  {index === selectedGameResults.length - 1 && (
                    <span className="star">&#9733;</span>
                  )}
                </NumberItem>
              ))}
            </NumberList>
          </>
        );
      case 'Lotto Results':
      case 'Lotto Plus yest':
      case 'Lotto Plus prev':
        return (
          <>
            <p>Lotto Results, 30 December, 2023</p>
            <NumberList>
              {selectedGameResults.map((number, index) => (
                <NumberItem
                  key={number}
                  number={number}
                  className={`lotto-number${index === selectedGameResults.length - 1 ? ' bonus-number' : ''}`}
                >
                  {number}
                  {index === selectedGameResults.length - 1 && (
                    <span className="star">&#9733;</span>
                  )}
                </NumberItem>
              ))}
            </NumberList>

            <p>Lotto Results, 27 December, 2023</p>
            <NumberList>
              {/* Replace with actual yesterday's numbers for Lotto Draw */}
              {lottoNumbers['Lotto Plus yest'].map((number, index) => (
                <NumberItem
                  key={number}
                  number={number}
                  className={`lotto-number${index === lottoNumbers[selectedGame].length - 1 ? ' bonus-number' : ''}`}
                >
                  {number}
                  {index === lottoNumbers[selectedGame].length - 1 && (
                    <span className="star">&#9733;</span>
                  )}
                </NumberItem>
              ))}
            </NumberList>
            <p>Lotto Results, 23 December, 2023</p>
            <NumberList>
              {/* Replace with actual 25 August results for Lotto Draw */}
              {lottoNumbers['Lotto Plus prev'].map((number, index) => (
                <NumberItem
                  key={number}
                  number={number}
                  className={`lotto-number${index === lottoNumbers[selectedGame].length - 1 ? ' bonus-number' : ''}`}
                >
                  {number}
                  {index === lottoNumbers[selectedGame].length - 1 && (
                    <span className="star">&#9733;</span>
                  )}
                </NumberItem>
              ))}
            </NumberList>
          </>
        );

      case 'Powerball Results':
      case 'Powerball Plus yest':
      case 'Powerball Plus prev':
        return (
          <>
            <p>Powerball Results, 29 December, 2023</p>
            <NumberList>
              {selectedGameResults.map((number, index) => (
                <NumberItem
                  key={number}
                  number={number}
                  className={`lotto-number${index === selectedGameResults.length - 1 ? ' bonus-number' : ''}`}
                >
                  {number}
                  {index === selectedGameResults.length - 1 && (
                    <span className="star">&#9733;</span>
                  )}
                </NumberItem>
              ))}
            </NumberList>

            <p>Powerball Results, 26 December, 2023</p>
            <NumberList>
              {/* Replace with actual yesterday's numbers for Lotto Draw */}
              {lottoNumbers['Powerball Plus yest'].map((number, index) => (
                <NumberItem
                  key={number}
                  number={number}
                  className={`lotto-number${index === lottoNumbers[selectedGame].length - 1 ? ' bonus-number' : ''}`}
                >
                  {number}
                  {index === lottoNumbers[selectedGame].length - 1 && (
                    <span className="star">&#9733;</span>
                  )}
                </NumberItem>
              ))}
            </NumberList>
            <p>Powerball Results, 22 December, 2023</p>
            <NumberList>
              {selectedGameResults.map((number, index) => (
                <NumberItem
                  key={number}
                  number={number}
                  className={`lotto-number${index === selectedGameResults.length - 1 ? ' bonus-number' : ''}`}
                >
                  {number}
                  {index === selectedGameResults.length - 1 && (
                    <span className="star">&#9733;</span>
                  )}
                </NumberItem>
              ))}
            </NumberList>
          </>
        );

      default:
        return null;
    }
  };

  

  return (
    <LottoNumbersContainer>
      <Column>
        <h3>Select the Section Below</h3>
        <GameList>
          {Object.keys(lottoNumbers).map((game) => {
            // Check if the game is one of the sections you want to hide in the first column
            if (
              game === 'Lotto Draw yest' ||
              game === 'Lotto Draw prev' ||
              game === 'Lotto Plus yest' ||
              game === 'Lotto Plus prev' ||
              game === 'Lotto Plus yest2' ||
              game === 'Lotto Plus prev2' ||
              game === 'Powerball yest' ||
              game === 'Powerball prev' ||
              game === 'Powerball Plus yest' ||
              game === 'Powerball Plus prev'
            ) {
              return null; // Skip rendering for these sections
            }
            return (
              <GameItem
                key={game}
                selected={selectedGame === game}
                onClick={() => handleGameSelect(game)}
              >
                {game}
              </GameItem>
            );
          })}
        </GameList>
      </Column>
      <Column>
        <SelectedGame>{selectedGame}</SelectedGame>
        {renderResults()}
      </Column>
    </LottoNumbersContainer>
  );

};

export default LottoNumbers;