import { Link } from "gatsby"
import Layout from "../components/Layout";
import * as React from "react";
import Breadcrumb from "../components/Breadcrumb";
import Seo from "../components/seo";

const AboutUs = ({ location }) => {

    return (
        <Layout>
            <div className="main-container">
                <div className="primary-container">
                <Breadcrumb location={location} />
                    <h1>About Us - Lotto Results Today</h1>

                    <p>Welcome to <strong>Lotto Results Today</strong>, your premier destination for comprehensive lottery information. We take pride in being <span class="highlight">Your Daily Source</span> for the latest results from various lotteries, including:</p>

                    <ul>
                        <li>South African Daily Lotto</li>
                        <li>Lotto</li>
                        <li>PowerBall</li>
                    </ul>

                    <b>Also Check: <Link to="/terms-and-conditions/">The Terms and Conditions for "Lotto Results Today"</Link></b>.
                    <br></br>
                    <br></br>
                    <strong>Our mission is to provide you with up-to-date and accurate lottery results, as well as insights to enhance your lottery experience. Whether you're a seasoned player or new to the world of lotteries, we've got you covered.</strong>

                    <p>Explore <Link to="/">our site</Link> To find the latest winning numbers, jackpot amounts, and upcoming draws. Additionally, make informed decisions when playing your favorite lotteries.</p>

                    <p>At Lotto Results Today, we are committed to delivering a user-friendly and informative platform that caters to your lottery needs. Stay tuned for exciting features and updates as we continue to evolve and enhance your lottery experience.</p>

                    <p>Thank you for choosing <strong>Lotto Results Today as Your Daily Source for lottery insights and results</strong>. Feel free to <Link to="/contact-us/">reach out</Link> if you have any questions or suggestions.</p>

                    <p>Good luck, and may the numbers be in your favor!</p>

                    <b>Also Check: <Link to="/privacy-policy/">The terms and conditions for "Lotto Results Today"</Link></b>.
                 
                </div>
            </div>
        </Layout>
    );
};

export const Head = () => (
    <Seo
      title="About Us - Lotto Results Today"
      description="Your Daily Source for SA Daily Lotto, Lotto, UK49s, France Lotto, and PowerBall Results and Predictions."
      keywords="Lotto Results, Daily Lotto Results, Lotto Plus 1 Results, Lotto Plus 2 Results, PowerBall results, Powerball Plus"
      canonical="https://www.lottoresultstoday.co.za/about-us/"
    />
  );

export default AboutUs;