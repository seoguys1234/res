import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { Link } from 'gatsby';

/**
 * LottoResults Component
 * Displays the results of the Ithuba Daily Lotto draw, including winning numbers, bonus ball, and prize divisions.
 */
const RealLottoPlus1Results = () => {
    // Fetch data from GraphQL
    const data = useStaticQuery(graphql`
    query {
        lottoPlus1Results {
          results {
            date
            winning_numbers
            bonus_ball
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
    const { date, winning_numbers, bonus_ball, divisions } = data.lottoPlus1Results.results;

    return (
        <div className="container mt-5">
            {/* Header */}
            <h2 className="text-center">
                South Africa Lotto Plus 1 Results for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </h2>

            <p>
                The Lotto Plus 1 results for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> are out! South Africans are excited as always, with the Lotto known for its big jackpots and simple play.
</p>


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
                {bonus_ball !== null && (
                    <div className="my-3">
                        <h4>Bonus Ball:</h4>
                        <div className="mx-auto p-3 bg-warning text-dark rounded-circle" style={{ width: '50px', height: '50px', fontSize: '1.5rem' }}>
                            {bonus_ball}
                        </div>
                    </div>
                )}

                {/* <p>Click <b><Link to="/results/lotto-plus-1-results-history/">here</Link></b> for Lotto Plus 1 History.</p> */}
            </div>

            {/* Divisions Table Section */}
            <div className="table-responsive">
                <h3 className="text-center">Lotto Plus 1 Prize Divisions for Winners</h3>
                <p>The Lotto Plus 1 Prize Divisions table shows the different prize levels. It lists the number of winners and prize amounts for each level, so you can see what you could win from the draw on <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>.</p>

                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Lotto Plus 1 Division</th>
                            <th>Lotto Plus 1 Winners</th>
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

export default RealLottoPlus1Results;
