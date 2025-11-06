import { Link } from "gatsby";
import Layout from "../../components/Layout";
import * as React from "react";
import Breadcrumb from "../../components/Breadcrumb";
import DailyLottoDraw from "../../components/RealDailyLottoResults";
import { graphql, useStaticQuery } from 'gatsby';
import { useState } from 'react';
import LottoCountDown from "../../components/LottoCountDown";
import Seo from "../../components/seo";
import AdSenseAd from "../../components/AdSenseAd"
import { Helmet } from "react-helmet";

const DailyLottoResults = ({ location }) => {
	const data = useStaticQuery(graphql`
    query {
      allDailyLottoResults {
        nodes {
          id
          results {
            date
            winning_numbers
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

	const dailyLottoResults = data.allDailyLottoResults.nodes;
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
			const result = dailyLottoResults.find(r => new Date(r.results.date).toLocaleDateString() === date);
			setAdditionalData(prev => ({
				...prev,
				[date]: result ? result.results.divisions : []
			}));
		}
	};

	return (
		<Layout>

			<div className="main-container">
				<div className="primary-container">
					<Breadcrumb location={location} />
					<h1>Latest South Africa Daily Lotto Results</h1>

					<p>
						South Africa Daily Lotto results are updated here every day at 9:00 PM, right after the draw. You can check the latest winning numbers, see how many people won, and view the prize divisions along with the total prize money paid out.
					</p>

					<DailyLottoDraw />

					<p><b>You may also be interested to check</b>: <Link to="/powerball-results/">Powerball Latest Results</Link></p>
					<LottoCountDown />
					<AdSenseAd />
					<p>
						We aim for accuracy, but <b><Link to='/'>Lotto Results Today</Link> is not liable for any errors in the Lotto results</b>. Please check the <Link to='https://www.nationallottery.co.za/results/lotto' target='_blank' rel='nofollow'>South Africa National Lottery website</Link> for verification.
					</p>
					<h2>How the Daily Lotto Works</h2>

					<p>The Ithuba Daily Lotto lets players win every day! Just <b>pick five numbers from 1 to 36, and every evening, five winning numbers are drawn</b>. Match all five to win the jackpot! You can check the latest <b>Daily Lotto results</b> here. Even matching fewer numbers can earn you a cash prize.</p>

					<p>A special feature of the Daily Lotto is that there’s no rollover jackpot. If no one matches all five, the prize pool is shared among those who matched fewer numbers. This means there’s always a winner, making the Daily Lotto a fun option!</p>
					<AdSenseAd />

					<h2>Checking Your Daily Lotto Results</h2>

					<p><b>Want to see if you won?</b> Check your Daily Lotto results right after the draw! You can visit the Ithuba website or use their official app. You can also go to a nearby lottery store or listen to TV and radio for the results.</p>

					<p><i><b>If you win, make sure to claim your prize! Bring your winning ticket and a valid ID with you.</b></i></p>
					<h2>Daily Lotto Historical Results – Past 9 Days</h2>
					<p>Check out the South Africa Daily Lotto results history with our archive of past winning numbers from the last 9 days. Discover trends and patterns in the results to help you understand the lottery better and enhance your chances of winning.</p>

					<table className="table daily-lotto mobFormat mobResult" style={{ width: '100%' }}>
						<thead>
							<tr>
								<th style={{ textAlign: 'center' }}>Date</th>
								<th style={{ textAlign: 'center' }}>Winning Results</th>
								<th style={{ textAlign: 'center' }}>Jackpot</th>
								<th style={{ textAlign: 'center' }}>Total Lucky Winners</th>
							</tr>
						</thead>
						<tbody>
							{dailyLottoResults.map(result => {
								const date = new Date(result.results.date).toLocaleDateString();

								return (
									<React.Fragment key={result.id}>
										<tr>
											<td data-title="Jackpot" className="nowrap">{date}</td>
											<td className="noBefore nowrap">
												<ul className="balls">
													{result.results.winning_numbers.map((num, index) => (
														<li key={index} className="result medium daily-lotto ball dark ball">{num}</li>
													))}
												</ul>
											</td>
											<td data-title="Jackpot" className="nowrap">{`R${result.results.total_pool_size.toFixed(2)}`}</td>
											<td data-title="Total Winners">{result.results.divisions.reduce((acc, div) => acc + div.winners, 0)}</td>
										</tr>
										<tr>
											<td colSpan="4" style={{ textAlign: 'center' }}>
												<a className="dd-r" href="#" onClick={(event) => toggleRow(date, event)}>
													{expandedRows[date] ? `Less information for ${new Date(result.results.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}` : `More information for ${new Date(result.results.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`}
												</a>
											</td>
										</tr>
										{expandedRows[date] && additionalData[date] && (
											<tr>
												<td colSpan="4">
													<table className="table table-striped">
														<thead>
															<tr>
																<th>Daily Lotto Division</th>
																<th>Daily Lotto Winners</th>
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
													<p><i>Results for {new Date(result.results.date).toLocaleDateString()}</i></p>
												</td>
											</tr>
										)}
									</React.Fragment>
								);
							})}
						</tbody>
					</table>

					<div className="container mt-5">
						<h2>Daily Lotto Results FAQs</h2>
						<p>Find answers to common questions about the South Africa Daily Lotto, including how it works, how to check results, and what happens if no one wins the jackpot. Get all the information you need to play and stay updated with the latest results!</p>

						{/* Bootstrap Accordion for FAQs */}
						<div className="accordion" id="faqAccordion">
							{/* FAQ 1 */}
							<div className="accordion-item">
								<h3 className="accordion-header" id="headingOne">
									<button
										className="accordion-button"
										type="button"
										data-bs-toggle="collapse"
										data-bs-target="#collapseOne"
										aria-expanded="true"
										aria-controls="collapseOne"
									>
										How does the Daily Lotto work?
									</button>
								</h3>
								<div
									id="collapseOne"
									className="accordion-collapse collapse show"
									aria-labelledby="headingOne"
									data-bs-parent="#faqAccordion"
								>
									<div className="accordion-body">
										The Ithuba Daily Lotto lets players win every day! Just pick five numbers from 1 to 36, and every evening, five winning numbers are drawn. Match all five to win the jackpot! Even matching fewer numbers can earn you a cash prize.
									</div>
								</div>
							</div>

							{/* FAQ 2 */}
							<div className="accordion-item">
								<h3 className="accordion-header" id="headingTwo">
									<button
										className="accordion-button collapsed"
										type="button"
										data-bs-toggle="collapse"
										data-bs-target="#collapseTwo"
										aria-expanded="false"
										aria-controls="collapseTwo"
									>
										How can I check my Daily Lotto results?
									</button>
								</h3>
								<div
									id="collapseTwo"
									className="accordion-collapse collapse"
									aria-labelledby="headingTwo"
									data-bs-parent="#faqAccordion"
								>
									<div className="accordion-body">
										You can check your Daily Lotto results right after the draw by visiting the Ithuba website, using their official app, going to a nearby lottery store, or listening to TV and radio for the results.
									</div>
								</div>
							</div>

							{/* FAQ 3 */}
							<div className="accordion-item">
								<h3 className="accordion-header" id="headingThree">
									<button
										className="accordion-button collapsed"
										type="button"
										data-bs-toggle="collapse"
										data-bs-target="#collapseThree"
										aria-expanded="false"
										aria-controls="collapseThree"
									>
										What happens if no one wins the jackpot?
									</button>
								</h3>
								<div
									id="collapseThree"
									className="accordion-collapse collapse"
									aria-labelledby="headingThree"
									data-bs-parent="#faqAccordion"
								>
									<div className="accordion-body">
										If no one matches all five numbers, the prize pool is shared among those who matched fewer numbers. This means there’s always a winner in the Daily Lotto.
									</div>
								</div>
							</div>
						</div>
					</div>


				</div>
			</div>
		</Layout>
	);
};

export const Head = () => (
	<>
		<Seo
			title="Daily Lotto Results | Check Today's Winning Numbers Here!"
			description="Get the latest Daily Lotto results right after tonight's draw. Check today's winning numbers and explore past results now!"
			canonical="https://www.lottoresultstoday.co.za/results/daily-lotto-results/"
		/>
		<script type="application/ld+json">
			{`
				{
					"@context": "https://schema.org",
					"@type": "WebPage",
					"name": "Daily Lotto Results | Check Today's Winning Numbers Here!",
					"description": "Get the latest Daily Lotto results right after tonight's draw. Check today's winning numbers and explore past results now!",
					"url": "https://www.lottoresultstoday.co.za/results/daily-lotto-results/",
					"mainEntity": {
					"@type": "FAQPage",
					"mainEntity": [
						{
						"@type": "Question",
						"name": "How does the Daily Lotto work?",
						"acceptedAnswer": {
							"@type": "Answer",
							"text": "The Ithuba Daily Lotto lets players win every day! Just pick five numbers from 1 to 36, and every evening, five winning numbers are drawn. Match all five to win the jackpot! Even matching fewer numbers can earn you a cash prize."
						}
						},
						{
						"@type": "Question",
						"name": "How can I check my Daily Lotto results?",
						"acceptedAnswer": {
							"@type": "Answer",
							"text": "You can check your Daily Lotto results right after the draw by visiting the Ithuba website, using their official app, going to a nearby lottery store, or listening to TV and radio for the results."
						}
						},
						{
						"@type": "Question",
						"name": "What happens if no one wins the jackpot?",
						"acceptedAnswer": {
							"@type": "Answer",
							"text": "If no one matches all five numbers, the prize pool is shared among those who matched fewer numbers. This means there’s always a winner in the Daily Lotto."
						}
						}
					]
				}
			}
		`}
		</script>
	</>
);

export default DailyLottoResults;