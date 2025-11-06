import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { Link } from 'gatsby';

/**
 * LottoPlus1Results Component
 * Displays the results of the Ithuba Lotto Plus 1 draw, including winning numbers, bonus ball, and prize divisions.
 */
const LottoPlus1Results = () => {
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
                South Africa Ithuba Lotto Plus 1 Results for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </h2>


            {/* Introductory Paragraph */}
            <p>
                The <Link to="/results/lotto-plus-1-results/">Ithuba Lotto Plus 1 Results</Link> for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> have just been revealed, sparking excitement among players. With its extra chances to win, Lotto Plus 1 results continue to be a favorite among lottery fans. Did fortune smile upon you this time?
</p>



            {/* Winning Numbers Section */}
            <div className="text-center mb-4">
                <h3 className="text-center">Latest Lotto Plus 1 Winning Numbers | <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span></h3>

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

                {/* <p>Click <b><Link to="/results/lotto-plus1-history/">here</Link></b> for Lotto Plus 1 History.</p> */}
            </div>

            {/* Divisions Table Section */}
            <div className="table-responsive">
                <h3 className="text-center">Lotto Plus 1 Prize Tiers for Winners</h3>
                <p>
                    Explore the Lotto Plus 1 Prize Tiers table to learn about the different winning levels available. Each tier showcases the number of winners along with the corresponding prize amounts awarded.
</p>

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

export default LottoPlus1Results;
