import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { Link } from 'gatsby';

/**
 * LottoResults Component
 * Displays the results of the Ithuba Daily Lotto draw, including winning numbers, bonus ball, and prize divisions.
 */
const RealPowerballPlusResults = () => {
  // Fetch data from GraphQL
  const data = useStaticQuery(graphql`
  query {
    powerballPlusResults {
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
  const { date, winning_numbers, powerball, divisions } = data.powerballPlusResults.results;

  return (
    <div className="container mt-5">
      {/* Header */}
      <h2 className="text-center">
        South Africa PowerBall Plus Results for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </h2>

      {/* Introductory Paragraph */}
      <p>The <Link to="https://www.nationallottery.co.za/results/powerball" target="_blank" rel="noopener noreferrer">PowerBall Plus Results</Link> for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> are available! South Africans are excited, as PowerBall is famous for its big jackpots and easy gameplay.</p>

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
            <h4>PowerBall Plus:</h4>
            <div className="mx-auto p-3 bg-warning text-dark rounded-circle" style={{ width: '50px', height: '50px', fontSize: '1.5rem' }}>
              {powerball}
            </div>
          </div>
        )}

        {/* <p>Click <b><Link to="/results/powerball-plus-results-history/">here</Link></b> for PowerBall Plus History.</p> */}
      </div>

      {/* Divisions Table Section */}
      <div className="table-responsive">
        <h3 className="text-center">PowerBall Plus Prize Divisions for Winners</h3>
        <p>The PowerBall Plus Prize Divisions table outlines the different winning levels, including the number of winners and prize amounts for each. This helps players see what they might win from the draw on <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>.</p>

        <table className="table table-striped">
          <thead>
            <tr>
              <th>PowerBall Plus Division</th>
              <th>PowerBall Plus Winners</th>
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

export default RealPowerballPlusResults;
