
import LottoCountDown from "../components/LottoCountDown";
import ZaLottoCountDown from "../components/ZaLottoCountDown"

import Layout from "../components/Layout";
import * as React from "react";

import { Link } from "gatsby"



import DailyLottoResults from "../components/DailyLottoResults";
import LottoResults from "../components/LottoResults";

import LottoPlus1Results from "../components/LottoPlus1Results";
import LottoPlus2Results from "../components/LottoPlus2Results";
import PowerballResults from "../components/PowerballResults";
import PowerballPlusResults from "../components/PowerballPlusResults";
import ZaLottoPlus1CountDown from "../components/ZaLottoPlus1CountDown";
import ZaLottoPlus2CountDown from "../components/ZaLottoPlus2CountDown";
import PowerballCountDown from "../components/PowerballCountDown";
import PowerballPlusCountDown from "../components/PowerballPlusCountDown";
import Breadcrumb from "../components/Breadcrumb";
import ErrorBoundary from "../components/ErrorBoundary";

import Seo from "../components/seo";
import AdSenseAd from "../components/AdSenseAd"


const IndexPage = ({ location }) => (
  <Layout>
    <div className="main-container">
      <div className="primary-container">
        <ErrorBoundary>
          <Breadcrumb location={location} />
        </ErrorBoundary >
        <h1>Fresh South African Lotto Draw Results: Stay Updated Now </h1>
        <div className="budge-home" style={{ display: 'flex', alignItems: 'center' }}>
          <p>
            {/* <img alt="logo" title="logo" src={Logo} /> */}

            <b>Discover Today’s Lotto Results: Stay Updated with Daily South African Lotto, PowerBall, and Daily Lotto Draws. Access accurate numbers, jackpot totals, and key insights for a better lottery experience. Your go-to source for the freshest lottery updates and winning details.</b>
          </p>
        </div>

        <ErrorBoundary>
          <AdSenseAd />
          <DailyLottoResults />
          <AdSenseAd />
          <LottoCountDown />

          <LottoResults />
 
          <ZaLottoCountDown />

          <LottoPlus1Results />
          
          <ZaLottoPlus1CountDown />
          
          <LottoPlus2Results />
          
          <ZaLottoPlus2CountDown />
          
          <PowerballResults />
          
          <PowerballCountDown />
          
          <PowerballPlusResults />

          <PowerballPlusCountDown />
          
        </ErrorBoundary>
        <h2>How to Play Online</h2>
        <p>Experience the thrill of online lotto with ease! Choose your lucky numbers, participate in virtual draws, and enjoy the excitement from the comfort of your home!</p>


        <div className="kj321">
          <div className="kjHfgh32">

            <div class="card card1">
              <h3>Select Your Game</h3>
              <p>Try different lotteries for big jackpots like PowerBall and Lotto, join the Daily Lotto for guaranteed prizes, and check out other exciting games.</p>
            </div>

            <div class="card card2">
              <h3>Choose Your Numbers</h3>
              <p>Pick your numbers for a chance to win, or use Quick Pick for a random selection. Increase your chances by adding more lines.</p>
            </div>

            <div class="card card3">
              <h3>Pick Draw Quantity</h3>
              <p>Pick either a single draw or multiple draws. Once you've confirmed and paid, sit back and wait for the results.</p>
            </div>
          </div>
        </div>
        <p class="jhHGl">

        <p>This site utilizes <a href="https://seohelpertools.com/" target="_blank" rel="noopener noreferrer">SEO Helper Tools</a> to optimize its search engine visibility and enhance overall performance.</p> 


          <b>Disclaimer</b> : While LottoResults strives diligently to provide accurate National Lottery results, we advise all visitors to cross-verify the numbers on the official <a href="https://www.nationallottery.co.za/">lottery website</a> to ensure their correctness. Please note that despite our best efforts, we cannot assume responsibility for any errors, inaccuracies, or omissions in the data presented here. The National Lottery results found within the official records maintained by national lottery Central shall take precedence, and all relevant game rules and regulations will be upheld.</p>
      </div>
    </div>
  </Layout>
);

export const Head = () => (
  <Seo
    title="South African Lotto Results Today | Daily Lotto, PowerBall & Jackpot Updates"
    description="Get the latest lottery results on our site. Stay informed, check your lucky numbers, and dream big with our up-to-date lotto results and jackpot information."
    keywords="Lotto Results, Daily Lotto Results, Lotto Plus 1 Results, Lotto Plus 2 Results, PowerBall results, Powerball Plus"
    canonical="https://www.lottoresultstoday.co.za"
  />
);


export default IndexPage;
