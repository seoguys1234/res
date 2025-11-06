import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDice, faGem, faMoneyBillWave, faGamepad, faMobileAlt } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'gatsby';
import { StaticImage } from "gatsby-plugin-image";
import Logo from '../images/logo.webp';
import ToggleBar from './ToggleBar';


function Header() {
  return (
    <div className="login">

      {/* <Link to="/" style={{ fontSize: 'var(--font-sm)', textDecoration: 'none' }}>
        <img alt="logo" title="logo" height={60} style={{ margin: 0 }} src={Logo} />
      </Link> */}

      <ToggleBar />

      <div className="information">
        <ul>
          <li className="parent-item">
            <Link to="/">
              Home
            </Link>
          </li>

          <li className="parent-item">
            <Link to="/results/daily-lotto-results/">
              Daily Lotto Results
            </Link>
          </li>

          <li className="parent-item">
            <div>
              Lotto Results
      <span className="dropdown-arrow">▼</span>
            </div>
            <ul className="sublist">
              <li>
                <Link to="/results/lotto-results/">Lotto Results</Link>
              </li>
              <li>
                <Link to="/results/lotto-plus-1-results/">Lotto Plus 1 Results</Link>
              </li>
              <li>
                <Link to="/results/lotto-plus-2-results/">Lotto Plus 2 Results</Link>
              </li>
            </ul>
          </li>

          <li className="parent-item">
            <div>
              Powerball Results
      <span className="dropdown-arrow">▼</span>
            </div>
            <ul className="sublist">
              <li>
                <Link to="/results/powerball-results/">Powerball</Link>
              </li>
              <li>
                <Link to="/results/powerball-plus-results/">Powerball Plus</Link>
              </li>
            </ul>
          </li>

        </ul>
      </div>
    </div>

  );
}

export default Header;
