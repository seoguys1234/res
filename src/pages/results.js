import { Link } from "gatsby"
import Layout from "../components/Layout";
import * as React from "react";
import Breadcrumb from "../components/Breadcrumb";
import Seo from "../components/seo";
import AdSenseAd from "../components/AdSenseAd"

const Results = ({ location }) => {

    return (
        <Layout>
            <div className="main-container">
                <div className="primary-container">
                    <Breadcrumb location={location} />
                    <h1>ZA Lotto, Daily Lotto & Powerball Results - Latest South African Lottery Numbers</h1>

                    <p>Welcome to <Link to="/">lottoresultstoday.co.za</Link>, your one-stop hub for South Africa's latest lottery results. Find up-to-date winning numbers for ZA Lotto, Daily Lotto, and Powerball. Stay informed about the biggest jackpots and upcoming draws. Check back after each draw to see if you're a lucky winner!</p>

                    <h2>ZA Lotto Results - Updated Daily</h2>
                    <p>Check the latest winning numbers for ZA Lotto below. Stay updated with every draw and see if you're a winner!</p>

                    <ul>
                        <li><Link to="/results/daily-lotto-results/">Latest Daily Lotto results</Link></li>
                        <li><Link to="/results/lotto-results/">ZA Updated Lotto results</Link></li>
                        <li><Link to="/results/lotto-plus-1-results/">Recent Lotto plus 1 results</Link></li>
                        <li><Link to="/results/lotto-plus-2-results/">Lotto plus 2 results</Link></li>
                        <li><Link to="/results/powerball-results/">ZA Powerball results</Link></li>
                        <li><Link to="/results/powerball-plus-results/">Latest Powerball Plus results</Link></li>
                    </ul>

                    <AdSenseAd />

                    <p>Please confirm the results on the official ZA Lotto website at <a href="https://www.nationallottery.co.za/" target="_blank">nationallottery.co.za</a> for accuracy.</p>


                    <h2>Frequently Asked Questions (FAQs)</h2>
                    <div className="accordion" id="faqAccordion">


                        <div className="accordion-item">
                            <h3 className="accordion-header" id="heading1">
                                <button
                                    className="accordion-button collapsed"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#collapse1"
                                    aria-expanded="false"
                                    aria-controls="collapse1"
                                >
                                    How often are ZA Lotto results updated?
          </button>
                            </h3>
                            <div
                                id="collapse1"
                                className="accordion-collapse collapse"
                                aria-labelledby="heading1"
                                data-bs-parent="#faqAccordion"
                            >
                                <div className="accordion-body">
                                    ZA Lotto results are updated after every draw. Make sure to check back regularly to see the latest numbers on our site or lottory official website.
          </div>
                            </div>
                        </div>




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
                                    Where can I confirm the official results?
          </button>
                            </h3>
                            <div
                                id="collapseTwo"
                                className="accordion-collapse collapse"
                                aria-labelledby="headingTwo"
                                data-bs-parent="#faqAccordion"
                            >
                                <div className="accordion-body">
                                    You can confirm the official results on the ZA Lotto website at{" "}
                                    <a href="https://www.nationallottery.co.za/" target="_blank" rel="noopener noreferrer">
                                        nationallottery.co.za
            </a>{" "}
                                    to ensure accuracy.
          </div>
                            </div>
                        </div>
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
                                    What happens if I miss a draw?
          </button>
                            </h3>
                            <div
                                id="collapseThree"
                                className="accordion-collapse collapse"
                                aria-labelledby="headingThree"
                                data-bs-parent="#faqAccordion"
                            >
                                <div className="accordion-body">
                                    No worries! You can find results from previous draws on this page,
                                    so you never miss out on checking your numbers.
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
    <Seo
        title="ZA Lotto, Daily Lotto & Powerball Results | Latest Winning Numbers in South Africa"
        description="Get the latest results for ZA Lotto, Daily Lotto, and Powerball in South Africa. Check winning numbers, draw schedules, and jackpot details for all major South African lotteries."
        keywords="Lotto Results, Daily Lotto Results, Lotto Plus 1 Results, Lotto Plus 2 Results, PowerBall results, Powerball Plus"
        canonical="https://www.lottoresultstoday.co.za/results/"
    />
);

export default Results;