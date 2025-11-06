import { Link } from "gatsby";
import Layout from "../../components/Layout";
import * as React from "react";
import Breadcrumb from "../../components/Breadcrumb";
import RealPowerballResults from "../../components/RealPowerballResults";
import { graphql, useStaticQuery } from 'gatsby';
import { useState } from 'react';
import PowerballCountDown from "../../components/PowerballCountDown";

import Seo from "../../components/seo";
import AdSenseAd from "../../components/AdSenseAd"


const PowerballResults = ({ location }) => {
	const data = useStaticQuery(graphql`
    query {
      allPowerballResults {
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
	const lottoResults = data.allPowerballResults.nodes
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
					<h1>Latest South Africa PowerBall Results</h1>

					<p>
          South Africa PowerBall results are updated at 9:00 PM after the draw. You can see the latest winning numbers, the number of winners, and the prize divisions with the total prize money.
          </p>

					<RealPowerballResults />
					<AdSenseAd />
					<PowerballCountDown />
					<AdSenseAd />
					<p>We aim for accuracy, but <b><Link to="/">Lotto Results Today</Link> isn't responsible for errors</b>. Please visit the <Link to="https://www.nationallottery.co.za/" target="_blank" rel="nofollow">National Lottery website</Link> to verify the results.</p>

					<h2>How the PowerBall Works</h2>

          <p>PowerBall draws take place around 21:00 on Tuesdays and Fridays, with ticket sales ending 30 minutes before each draw. To play, <b>select five numbers from 1 to 50 and a PowerBall number from 1 to 20. Your goal is to match your numbers with the winning ones</b>. Here’s how to enter PowerBall at a retailer or online:</p>

          <h3>Online:</h3>
          <p>Create an online lottery account and add funds. For each board, <b>pick five numbers from 1 to 50 and one PowerBall number from 1 to 20</b>. You can do this for as many boards as you like. Choose how many draws you want to enter, then confirm and pay for your ticket.</p>
		  <AdSenseAd />
          <h3>In-Store:</h3>
          <p>Visit an authorized lottery retailer to get a PowerBall betslip. Check the box for PowerBall Plus if you want to enter that too. <b>Choose five numbers from 1 to 50 in the first grid and one number from 1 to 20 in the second grid, or select 'Quick Pick' for random numbers</b>. Mark how many draws you'd like to enter, pay for your entries, and write your name on the back of the receipt.</p>

					<p><i><b>If you’re lucky enough to win, don’t forget to collect your prize! Just bring your winning ticket along with a valid form of identification.</b></i></p>

					<h2>PowerBall Historical Results – Past 3 Draw</h2>
					<p>Look at our archive of PowerBall winning numbers from the last 3 draw. This can help you see trends and patterns that might improve your chances of winning.</p>
					<AdSenseAd />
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
        title="PowerBall Results | Latest Winning Numbers"
        description="Find the latest PowerBall results here right after each night's draw. Check the current results and browse past draws."
        keywords="PowerBall results, sa PowerBall results"
        canonical="https://www.lottoresultstoday.co.za/results/powerball-results/"
    />
);

export default PowerballResults;
