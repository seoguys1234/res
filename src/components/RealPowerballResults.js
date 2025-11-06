import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { Link } from 'gatsby';

/**
 * LottoResults Component
 * Displays the results of the Ithuba Daily Lotto draw, including winning numbers, bonus ball, and prize divisions.
 */
const RealPowerballResults = () => {
  // Fetch data from GraphQL
  const data = useStaticQuery(graphql`
  query {
    powerballResults {
      results {
        date
        winning_numbers
        powerball
        divisions {
          division
          winners
          winning_amount
        }
      }
    }
  }
`);

  // Destructure fetched data
  const { date, winning_numbers, powerball, divisions } = data.powerballResults.results;

  return (
    <div className="container mt-5">
      {/* Header */}
      <h2 className="text-center">
        South Africa PowerBall Results for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </h2>

      {/* Introductory Paragraph */}
      <p>The <Link to="https://www.nationallottery.co.za/results/powerball" target="_blank" rel="noopener noreferrer">PowerBall Results</Link> for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> are here! People in South Africa are thrilled, as PowerBall is known for its large jackpots and simple play.</p>

      {/* Winning Numbers Section */}
      <div className="text-center mb-4">
        

        <div className="d-flex justify-content-center">
          {winning_numbers.map((num, index) => (
            <div key={index} className="mx-2 p-3 bg-primary text-white rounded-circle" style={{ width: '50px', height: '50px', fontSize: '1.5rem' }}>
              {num}
            </div>
          ))}
        </div>

        {/* Bonus Ball Display */}
        {powerball !== null && (
          <div className="my-3">
            <h4>PowerBall:</h4>
            <div className="mx-auto p-3 bg-warning text-dark rounded-circle" style={{ width: '50px', height: '50px', fontSize: '1.5rem' }}>
              {powerball}
            </div>
          </div>
        )}

        {/* <p>Click <b><Link to="/results/powerball-results-history/">here</Link></b> for PowerBall History.</p> */}
      </div>

      {/* Divisions Table Section */}
      <div className="table-responsive">
        <h3 className="text-center">PowerBall Prize Divisions for Winners</h3>
        <p>The PowerBall Prize Divisions table displays the various winning levels. It shows the number of winners and the prize amounts for each level, helping players understand their possible winnings from the draw on <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>. </p>

        <table className="table table-striped">
          <thead>
            <tr>
              <th>PowerBall Division</th>
              <th>PowerBall Winners</th>
              <th>Winning Amount (ZAR)</th>
            </tr>
          </thead>
          <tbody>
            {divisions.map((division, index) => (
              <tr key={index}>
                <td><b>{division.division}</b></td>
                <td><b>{division.winners.toLocaleString()}</b></td>
                <td><span><b>R{division.winning_amount.toFixed(2)}</b></span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RealPowerballResults;
