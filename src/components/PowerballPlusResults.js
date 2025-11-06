import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import { Link } from 'gatsby';

/**
 * PowerballPlusResults Component
 * Displays the results of the Ithuba Powerball Plus draw, including winning numbers, bonus ball, and prize divisions.
 */
const PowerballPlusResults = () => {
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
        South Africa Ithuba Powerball Plus Results for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </h2>


      {/* Introductory Paragraph */}
      <p>
        The <Link to="/results/powerball-plus-results/">Powerball Plus results</Link> for <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span> are in, and players are buzzing with excitement. Offering additional chances to win big, Powerball Plus remains a favorite among lottery fans. Were you one of tonight's lucky winners?
</p>


      {/* Winning Numbers Section */}
      <div className="text-center mb-4">
        <h3 className="text-center">Latest Powerball Plus Winning Numbers | <span>{new Date(date).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span></h3>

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

        {/* <p>Click <b><Link to="/results/powerball-plus-history/">here</Link></b> for Powerball Plus History.</p> */}
      </div>

      {/* Divisions Table Section */}
      <div className="table-responsive">
        <h3 className="text-center">Powerball Plus Prize Tiers for Winners</h3>
        <p>
          The Powerball Plus Prize Tiers table outlines the different winning categories for Powerball Plus. It shows the number of winners in each tier and the respective prize amounts awarded.
</p>


        <table className="table table-striped">
          <thead>
            <tr>
              <th>Powerball Plus Division</th>
              <th>Powerball Plus Winners</th>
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

export default PowerballPlusResults;
