import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { Link } from 'gatsby';

const RealDailyLottoResults = () => {
  const data = useStaticQuery(graphql`
    query {
      dailyLottoResults {
        results {
          date
          winning_numbers
          divisions {
            division
            winners
            winning_amount
          }
        }
      }
    }
  `);

  const { date, winning_numbers, divisions } = data.dailyLottoResults.results;

  return (
    <div className="container mt-5">
      <h2 className="text-center">Today's Latest Daily Lotto Result for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span></h2>

      <p><p>
  Find the latest Daily Lotto results below for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>. The next draw will appear here at 9:00 PM every day after the draw.
</p>
</p>
      {/* Display Winning Numbers */}
      <div className="text-center mb-4">        
        <div className="d-flex justify-content-center">
          {winning_numbers.map((num, index) => (
            <div key={index} className="mx-2 p-3 bg-primary text-white rounded-circle" style={{ width: '50px', height: '50px', fontSize: '1.5rem' }}>
              {num}
            </div>
          ))}
        </div>
        {/* <p>Click <b><Link to="/results/daily-lotto-results-history/">here</Link></b> for Daily Lotto History.</p> */}
      </div>

      {/* Divisions Table */}
      <div className="table-responsive">
        <h3 className="text-center"><span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> Daily Lotto Prize Divisions for Winners</h3>
        <p>The Daily Lotto Prize Divisions table displays the various winnings, including the number of winners and prize amounts, helping players see their potential prizes for the draw on <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>.</p>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Daily Lotto Division</th>
              <th>Daily Lotto Winners</th>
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

export default RealDailyLottoResults;
