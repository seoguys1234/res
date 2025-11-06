import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { Link } from 'gatsby';

/**
 * PowerballResults Component
 * Displays the results of the Ithuba Powerball draw, including winning numbers, bonus ball, and prize divisions.
 */
const PowerballResults = () => {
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
                South Africa Ithuba Powerball Results for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </h2>


            {/* Introductory Paragraph */}
            <p>
                The <Link to="/results/powerball-results/">Powerball results</Link> for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> are out, and excitement is running high. Known for its huge jackpots and electrifying gameplay, Powerball continues to captivate players nationwide. Were you one of tonight's fortunate winners?
</p>



            {/* Winning Numbers Section */}
            <div className="text-center mb-4">
                <h3 className="text-center">Latest Powerball Winning Numbers | <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span></h3>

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
                        <h4>Powerball:</h4>
                        <div className="mx-auto p-3 bg-warning text-dark rounded-circle" style={{ width: '50px', height: '50px', fontSize: '1.5rem' }}>
                            {powerball}
                        </div>
                    </div>
                )}

                {/* <p>Click <b><Link to="/results/powerball-history/">here</Link></b> for Powerball History.</p> */}
            </div>

            {/* Divisions Table Section */}
            <div className="table-responsive">
                <h3 className="text-center">Powerball Prize Tiers for Winners</h3>
                <p>
                    The Powerball Prize Tiers table showcases the different levels of winnings for Powerball. It offers a detailed breakdown of the number of winners in each tier and the prize amounts awarded.
</p>

                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Powerball Division</th>
                            <th>Powerball Winners</th>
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

export default PowerballResults;
