import React from "react";
import { Link } from 'gatsby';
import { StaticImage } from "gatsby-plugin-image";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faDice, faStar, faMoneyCheckAlt, faComment,faCity } from '@fortawesome/free-solid-svg-icons';

const Sidebar = () => {
    return (
        <div className="sidebar-main">
            <div className="Search">
                <input type="text" placeholder="Search" />
            </div>

            <div className="casino-resouces">

                <p>
                    <FontAwesomeIcon icon={faDice} className="resources-icon" />
                    Casino Resources in AU</p>
                <ul className="checkmark-list">
                    <li> <Link to="/big-win-casinos/">Big Win Casinos</Link></li>
                    <li> <Link to="/safe-online-casino/">Safe Online Casino</Link></li>
                    <li> <Link to="/high-roller-casino/">High Roller Casino</Link></li>
                    <li> <Link to="/real-money-casino/">Real Money Casino</Link></li>
                    <li> <Link to="/fatest-payout-casinos/">Fatest Payout Casinos</Link></li>
                    <li> <Link to="/new-online-casino/">New Online casino</Link></li>
                </ul>
            </div>

           

            <div className="top-casino">
                <p><FontAwesomeIcon icon={faCity} className="resources-icon" />
                Online Gambling</p>
                <ul className="checkmark-list">
                    <li> <Link to ="/state/">state</Link></li>
                    <li> <Link to ="/mastercard-casinos/">New South Wales</Link></li>
                    <li> <Link to ="/paypal-casinos/">Victoria</Link></li>
                    <li> <Link to ="/paysafecard-casinos/">Queensland</Link></li>
                    <li> <Link to ="/amex-casinos/">South South Africa </Link></li>
                    <li> <Link to ="/amex-casinos/">Western South Africa</Link></li>
                    <li> <Link to ="/amex-casinos/">Tasmania</Link></li>
                    <li> <Link to ="/amex-casinos/">South African Capital Territory</Link></li>
                    <li> <Link to ="/amex-casinos/">Northern Territory</Link></li>
              
                </ul>
            </div>

             <div className="top-casino">
                <p><FontAwesomeIcon icon={faMoneyCheckAlt} className="resources-icon" />
                    Banking options</p>
                <ul className="checkmark-list">
                    <li> <Link to ="/payment-methods/">Banking options</Link></li>
                    <li> <Link to ="/mastercard-casinos/">Mastercard casinos</Link></li>
                    <li> <Link to ="/paypal-casinos/">PayPal casinos</Link></li>
                    <li> <Link to ="/paysafecard-casinos/">Paysafecard casinos</Link></li>
                    <li> <Link to ="/amex-casinos/">AMEX casinos</Link></li>
                </ul>
            </div>





           

            <div className="top-casino">
                <p><FontAwesomeIcon icon={faComment} className="resources-icon" />
                    Casino Reviews</p>
                <ul className="checkmark-list">
                    <li> <Link to="/stellar-spins-casino-review/">Stellar Spins casino review</Link></li>
                    <li> <Link to="/get-slots-casino-review/">Get Slots casino review</Link></li>
                    <li> <Link to="/nbet-casino-review/">NBET casino review</Link></li>
                    <li> <Link to="/ricky-casino-review/">Ricky casino review</Link></li>
                    <li> <Link to="/stay-casino-review/">Stay casino review</Link></li>
                    <li> <Link to="/play-zilla-casino-review/">Play Zilla casino review</Link></li>
                    <li> <Link to="/lucky-7-casino-review/">Lucky 7 casino review</Link></li>
                    <li> <Link to="/north-casino-review/">North casino review</Link></li>
                    <li> <Link to="/casitsu-casino-review/">Casitsu casino review</Link></li>
                    <li> <Link to="/skycrown-casino-review/">Skycrown casino review</Link></li>
                </ul>
            </div>

        </div>
    );
};

export default Sidebar;
