import { Link } from "gatsby";
import Layout from "../../components/Layout";
import * as React from "react";
import Breadcrumb from "../../components/Breadcrumb";
import RealPowerballPlusResults from "../../components/RealPowerballPlusResults";
import { graphql, useStaticQuery } from 'gatsby';
import { useState } from 'react';
import PowerballPlusCountDown from "../../components/PowerballPlusCountDown";
import Seo from "../../components/seo";
import AdSenseAd from "../../components/AdSenseAd"


const PowerballPlusResults = ({ location }) => {
  const data = useStaticQuery(graphql`
    query {
      allPowerballPlusResults {
        nodes {
          id
          results {
            date
            winning_numbers
            powerball
            total_pool_size
            divisions {
              division
              winners
              winning_amount
            }
          }
        }
      }
    }
  `);

  // Get the last 6 results, ordered by date descending (latest first)
  const lottoResults = data.allPowerballPlusResults.nodes
    .map(node => node.results)
    .sort((a, b) => new Date(b.date) - new Date(a.date)) // Sort by date descending
    .slice(0, 6); // Take the last 6 results

  const [expandedRows, setExpandedRows] = useState({});
  const [additionalData, setAdditionalData] = useState({});

  const toggleRow = (date, event) => {
    event.preventDefault(); // Prevent scrolling to top
    setExpandedRows(prev => ({
      ...prev,
      [date]: !prev[date], // Toggle the visibility
    }));

    // Fetch additional data for the selected date
    if (!additionalData[date]) {
      const result = lottoResults.find(r => new Date(r.date).toLocaleDateString() === date);
      setAdditionalData(prev => ({
        ...prev,
        [date]: result ? result.divisions : []
      }));
    }
  };

  return (
    <Layout>
      <div className="main-container">
        <div className="primary-container">
          <Breadcrumb location={location} />
          <h1>South Africa PowerBall Plus Results Latest</h1>

          <p>
            South Africa PowerBall Plus results are updated at 9:00 PM after each draw. Check the latest winning numbers, total winners, and prize divisions here.
          </p>

          <RealPowerballPlusResults />
          <AdSenseAd />
          <PowerballPlusCountDown />
          <AdSenseAd />
          <p>We try to be accurate, but <b><Link to="/">Lotto Results Today</Link> isn't responsible for mistakes</b>. Please check the <Link to="https://www.nationallottery.co.za/" target="_blank" rel="nofollow">National Lottery website</Link> to confirm the results.</p>

          <h2>How the PowerBall Plus Works</h2>

          <p><b>PowerBall Plus is played every Tuesday and Friday at 21:00, along with the main PowerBall draw. It costs R2.50 per board, so entering both games totals R7.50</b>. You don't need to choose extra numbers, as the main game board automatically enters you into the Plus game. Ticket sales end at 20:30, just before the draw.</p>

          <h3>Online:</h3>
          <p>
          <b>Create or log into your online lottery account, then select PowerBall. Choose five numbers from 1 to 50 and one PowerBall from 1 to 20, or use Quick Pick</b>. Select the PowerBall Plus option, choose how many draws to enter, and proceed to checkout to pay for your entries.</p>
          <AdSenseAd />
          <h3>In-Store:</h3>
          <p>Visit a lottery retailer to fill out a betslip and check the PowerBall Plus box. <b>Choose five numbers and one PowerBall for as many boards as you want, and specify the number of draws or leave it blank for one</b>. Pay for your ticket and keep it safe until the draw.</p>

          <p><i><b>If you’re lucky enough to win, don’t forget to collect your prize! Just bring your winning ticket along with a valid form of identification.</b></i></p>
          <AdSenseAd />
          <h2>PowerBall Plus Historical Results – Past 3 draw</h2>
          <p>Check our archive of PowerBall Plus winning numbers from the past 3 draw. This can help you spot trends and patterns that could boost your chances of winning.</p>

          <table className="table daily-lotto mobFormat mobResult" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'center' }}>Date</th>
                <th style={{ textAlign: 'center' }}>PowerBall Winning Numbers</th>
                <th style={{ textAlign: 'center' }}>PowerBall Number</th>
                <th style={{ textAlign: 'center' }}>Jackpot</th>
                <th style={{ textAlign: 'center' }}>Total Lucky Winners</th>
              </tr>
            </thead>
            <tbody>
              {lottoResults.map(result => {
                const date = new Date(result.date).toLocaleDateString();

                return (
                  <React.Fragment key={result.id}>
                    <tr>
                      <td data-title="Date" className="nowrap">{date}</td>
                      <td className="noBefore nowrap">
                        <ul className="balls">
                          {result.winning_numbers.map((num, index) => (
                            <li key={index} className="result medium daily-lotto ball dark ball">{num}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="nowrap">
                        <span className="bonus-ball">{result.powerball}</span>
                      </td>
                      <td data-title="Jackpot" className="nowrap">{`R${result.total_pool_size.toFixed(2)}`}</td>
                      <td data-title="Total Winners">{result.divisions.reduce((acc, div) => acc + div.winners, 0)}</td>
                    </tr>
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center' }}>
                        <a className="dd-r" href="#" onClick={(event) => toggleRow(date, event)}>
                          {expandedRows[date] ? `Less information for ${new Date(result.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}` : `More information for ${new Date(result.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`}
                        </a>
                      </td>
                    </tr>
                    {expandedRows[date] && additionalData[date] && (
                      <tr>
                        <td colSpan="5">
                          <table className="table table-striped">
                            <thead>
                              <tr>
                                <th>PowerBall Division</th>
                                <th>PowerBall Winners</th>
                                <th>Winning Amount (ZAR)</th>
                              </tr>
                            </thead>
                            <tbody>
                              {additionalData[date].map((division, index) => (
                                <tr key={index}>
                                  <td><b>{division.division}</b></td>
                                  <td><b>{division.winners}</b></td>
                                  <td><span><b>{`R${division.winning_amount}`}</b></span></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <p><i>Results for {new Date(result.date).toLocaleDateString()}</i></p>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>


        </div>
      </div>
    </Layout>
  );
};

export const Head = () => (
  <Seo
      title="PowerBall Plus Results | Latest Winning Numbers"
      description="Find the latest PowerBall Plus results here right after each night's draw. Check the current results and browse past draws."
      keywords="PowerBall Plus results, sa PowerBall Plus results"
      canonical="https://www.lottoresultstoday.co.za/results/powerball-plus-results/"
  />
);

export default PowerballPlusResults;
