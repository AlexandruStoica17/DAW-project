import React from "react";
import { Link } from "react-router-dom";
import "./style.css";

const Footer = (): JSX.Element => {
  return (
    <div className="page">
      <div className="footer">
        <div className="menuIcons">
          <ul className="menuFooter">
            <li>
              <Link to="homeTurism" className="link">
                Acasă
              </Link>
            </li>
            <li>
              <Link to="destTurism.html" className="link">
                Destinații
              </Link>
            </li>
            <li>
              <Link to="contactAgentie.html" className="link">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div className="logoAndCreditsFoot">
          <p className="logoFooter">AdventureAxis</p>
          <p className="logoCredits">©AvetureAxis 2024. All rights reserved.</p>
        </div>
        <div className="socials">
          <img
            src={process.env.PUBLIC_URL + "/images/fb.png"}
            alt="facebookLogo"
          />
          <img
            src={process.env.PUBLIC_URL + "/images/ig.png"}
            alt="instaLogo"
          />
          <img
            src={process.env.PUBLIC_URL + "/images/mail.png"}
            alt="mailLogo"
          />
          <a href="mailto:adventureaxis@gmail.com" className="link">
            adventureaxis@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
