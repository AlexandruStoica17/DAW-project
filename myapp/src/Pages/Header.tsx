import React from 'react';
import { Link } from 'react-router-dom';
import './style.css';
const Header= () : JSX.Element => {
        return (
            <div className='page'>
                <div className="header">
                <div className="menuIcons">
                    <ul className="menu">
                        <li><Link to="homeTurism" className="link">Acasă</Link></li>
                        <li><Link to="destTurism" className="link">Destinații</Link></li>
                        <li><Link to="contactAgentie.html" className="link">Contact</Link></li>
                    </ul>
                </div>
                <div className="logo">
                    <p className="logoAdv">AdventureAxis</p>
                </div>
                <div className="icons">
                    <img src="images/search.png" alt="search" />
                    <Link to="/register">
                        <img src="images/account.png" alt="profile" />
                    </Link>
                    <img src="images/cart.png" alt="cart" />
                </div>
            </div></div>
            
        );
    };
    
    export default Header;
