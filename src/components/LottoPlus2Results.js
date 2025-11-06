import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { Link } from 'gatsby';

/**
 * LottoPlus2Results Component
 * Displays the results of the Ithuba Lotto Plus 2 draw, including winning numbers, bonus ball, and prize divisions.
 */
const LottoPlus2Results = () => {
    // Fetch data from GraphQL
    const data = useStaticQuery(graphql`
    query {
      lottoPlus2Results {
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
    const { date, winning_numbers, bonus_ball, divisions } = data.lottoPlus2Results.results;

    return (
        <div className="container mt-5">
            {/* Header */}
            <h2 className="text-center">
                Gauteng South Africa Lotto Plus 2 Results for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </h2>


            {/* Introductory Paragraph */}
            <p>
                <p>
                    The anticipation is high as the <Link to="/results/lotto-plus-2-results/">Ithuba Lotto Plus 2 Results</Link> for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> are officially out. Offering an additional opportunity to strike it big, this exciting game adds a fresh twist to the lottery fun. Were you among the lucky winners?
</p>


            </p>

            {/* Winning Numbers Section */}
            <div className="text-center mb-4">
                <h3 className="text-center">Latest Lotto Plus 2 Winning Numbers | <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span></h3>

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

                {/* <p>Click <b><Link to="/results/lotto-plus2-history/">here</Link></b> for Lotto Plus 2 History.</p> */}
            </div>

            {/* Divisions Table Section */}
            <div className="table-responsive">
                <h3 className="text-center">Lotto Plus 2 Prize Tiers for Winners</h3>
                <p>
                    Check out the Lotto Plus 2 Prize Tiers table to explore the different prize categories. Each tier outlines the number of winners and the respective prize amounts they received.
</p>


                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Lotto Plus 2 Division</th>
                            <th>Lotto Plus 2 Winners</th>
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

export default LottoPlus2Results;
