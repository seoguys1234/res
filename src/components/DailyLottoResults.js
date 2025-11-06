import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { Link } from 'gatsby';

const DailyLottoResults = () => {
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
      <h2 className="text-center">Ithuba South Africa Daily Lotto Results for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span></h2>

      <p>
        The excitement continues with the <Link to="/results/daily-lotto-results/">Ithuba Daily Lotto</Link>! The draw on <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> has thrilled participants, with players eagerly checking their tickets for the latest winning numbers. This much-loved daily lottery keeps South Africans engaged, offering them the chance to hit it big by selecting just five fortunate numbers.
</p>



      {/* Display Winning Numbers */}
      <div className="text-center mb-4">
        <h3 className="text-center">Latest Winning Numbers for the Daily Lotto</h3>
        <p>Were you a part of the latest Daily Lotto draw? The moment of truth is here! Check out the winning numbers for the Daily Lotto on <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> and see if you're a lucky winner.</p>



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
        <h3 className="text-center">Prize Breakdown for Daily Lotto Winners</h3>
        <p>The Daily Lotto Prize Breakdown highlights the various prize tiers for the Daily Lotto. It details the number of winners in each division along with the prize amounts awarded. This allows players to see their potential winnings for the draw on <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>.</p>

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

export default DailyLottoResults;
