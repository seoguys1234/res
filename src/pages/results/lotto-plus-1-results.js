import { Link } from "gatsby";
import Layout from "../../components/Layout";
import * as React from "react";
import Breadcrumb from "../../components/Breadcrumb";
import RealLottoPlus1Results from "../../components/RealLottoPlus1Results";
import { graphql, useStaticQuery } from 'gatsby';
import { useState } from 'react';
import ZaLottoPlus1CountDown from "../../components/ZaLottoPlus1CountDown";
import Seo from "../../components/seo";
import AdSenseAd from "../../components/AdSenseAd"


const LottoPlus1Results = ({ location }) => {
	const data = useStaticQuery(graphql`
    query {
      allLottoPlus1Results {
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
	const lottoResults = data.allLottoPlus1Results.nodes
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
					<h1>Latest Lotto Plus 1 Results for South Africa</h1>

					<p>
          Lotto Plus 1 results are updated here daily at 9:00 PM, right after the draw. Check the winning numbers, number of winners, and prize divisions along with the winning amount (ZAR) money.
          </p>

					<RealLottoPlus1Results />
					<AdSenseAd />
					<ZaLottoPlus1CountDown />
					<AdSenseAd />
					<p> We do our best to be accurate, but <b><Link to="/">Lotto Plus Results</Link> isn’t responsible for mistakes</b>. Please check the <Link to="https://www.nationallottery.co.za/results/lotto-plus-1-results" target="_blank" rel="nofollow">National Lottery website</Link> to confirm results. </p>

					<h2>Lotto Plus 1 Historical Results – Past 2 Draw</h2>
					<p>Explore the Lotto's past winning numbers from the last 2 Draw. Look for patterns to help improve your understanding of the lottery and boost your chances of winning.</p>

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
																<th>Lotto Plus 1 Division</th>
																<th>Lotto Plus 1 Winners</th>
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
        title="Lotto Plus 1 Results | Latest Winning Numbers"
        description="The latest Lotto Plus 1 results are posted here right after each draw. Check latest result and explore past draws here."
        keywords="lotto results plus 1, sa lotto results plus 1"
        canonical="https://www.lottoresultstoday.co.za/results/lotto-plus-1-results/"
    />
);

export default LottoPlus1Results;
