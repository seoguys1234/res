import { Link } from "gatsby";
import Layout from "../../components/Layout";
import * as React from "react";
import Breadcrumb from "../../components/Breadcrumb";
import RealLottoResults from "../../components/RealLottoResults";
import { graphql, useStaticQuery } from 'gatsby';
import { useState } from 'react';
import ZaLottoCountDown from "../../components/ZaLottoCountDown"
import Seo from "../../components/seo";
import AdSenseAd from "../../components/AdSenseAd"

const LottoResults = ({ location }) => {
	const data = useStaticQuery(graphql`
    query {
      allLottoResults {
        nodes {
          id
          results {
            date
            winning_numbers
            bonus_ball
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
	const lottoResults = data.allLottoResults.nodes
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
					<h1>Latest ZA Lotto Results</h1>

					<p>
          ZA Lotto results are updated here at 9:00 PM, right after the draw. You can check the latest winning numbers, see how many winners there are, and view the prize divisions along with the total prize money.
          </p>

					<RealLottoResults />
					<AdSenseAd />
					<ZaLottoCountDown />
					<AdSenseAd />
					<p> We try to be accurate, but <b><Link to="/">Lotto Results Today</Link> is not responsible for any mistakes</b>. Please check the <Link to="https://www.nationallottery.co.za/results/lotto" target="_blank" rel="nofollow">National Lottery website</Link> to confirm the results. </p>

					<h2>How the Lotto Works</h2>

          <p>You must buy your Lotto tickets before 20:30 on draw days. Here’s how to play:</p>
          <h3>Online:</h3>
          <p>Register or sign in to your account. Choose six numbers from 1 to 52 or select Quick Pick for random numbers. Decide on Lotto Plus entries and how many draws to enter, then pay for your entries. You’ll receive an email confirmation, and your numbers will be saved.</p>

          <h3>In-Store:</h3>
          <p>Get a betslip from a lottery store. Mark the boxes for Lotto Plus if you want to play those games. Choose six numbers or use Quick Pick for random numbers. Decide on the number of draws or leave it blank for a single entry. Pay the cashier and keep your ticket safe.</p>

					<p><i><b>If you win, be sure to claim your prize! Bring your winning ticket and a valid ID.</b></i></p>
					<AdSenseAd />
					<h2>Lotto Historical Results – Past 2 Draw</h2>
					<p>Check out the Lotto's history with our archive of past winning numbers from the last 2 Draw. Discover trends and patterns in the results to help you understand the lottery better and enhance your chances of winning.</p>

					<table className="table daily-lotto mobFormat mobResult" style={{ width: '100%' }}>
						<thead>
							<tr>
								<th style={{ textAlign: 'center' }}>Date</th>
								<th style={{ textAlign: 'center' }}>Winning Numbers</th>
								<th style={{ textAlign: 'center' }}>Bonus Number</th>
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
												<span className="bonus-ball">{result.bonus_ball}</span>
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
																<th>Lotto Division</th>
																<th>Lotto Winners</th>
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
        title="Lotto Results | Latest Winning Numbers"
        description="The latest Lotto results are posted here right after each night's draw. Check latest result and explore past draws here."
        keywords="lotto results, sa lotto results"
        canonical="https://www.lottoresultstoday.co.za/results/lotto-results/"
    />
);

export default LottoResults;
