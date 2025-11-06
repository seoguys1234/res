import React, { useState } from "react";
import { Link } from "gatsby";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDice,
  faMoneyBillWave,
  faGamepad,
  faMobileAlt,
} from "@fortawesome/free-solid-svg-icons";


const ToggleBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <button className="toggle-button" onClick={handleToggle} aria-label="Toggle Button">
        <div className={`bar ${isOpen ? "active" : ""}`}></div>
        <div className={`bar ${isOpen ? "active" : ""}`}></div>
        <div className={`bar ${isOpen ? "active" : ""}`}></div>
      </button>
      {isOpen && (
        <div className="toggle-bar-container"> {/* Added a container div */}
          <div className="toggle-bar-backdrop" onClick={handleToggle}></div> {/* Backdrop */}
          <div className="information-details">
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
                <Link to="/results/lotto-results/">
                Lotto Results
                </Link>
                <ul className="sublist">
                  <li>
                    <Link to="/results/lotto-plus-1-results/">Lotto Plus 1 Results</Link>
                  </li>
                  <li>
                    <Link to="/results/lotto-plus-2-results/">Lotto Plus 2 Results</Link>
                  </li>
                </ul>
              </li>

               <li className="parent-item">
                <Link to="/results/powerball-results/">
                PowerBall Results
                </Link>
                <ul className="sublist">
                  <li>
                    <Link to="/results/powerball-plus-results/">PowerBall Plus Results</Link>
                  </li>
                </ul>
              </li>

{/*               
              <li className="parent-item">
                <Link to="/results/powerball-results/">
                Lotto Predictions
                </Link>
                <ul className="sublist">
                  <li>
                    <Link to="/powerball-plus-results/">PowerBall Plus Results</Link>
                  </li>
                </ul>
              </li> */}

            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToggleBar;
