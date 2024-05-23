import React from 'react';
import "./style.css"
import { useNavigate } from 'react-router-dom';


export const HomeTurism = () : JSX.Element => {
    
    return (
        <div className="page">
              <div className="banner">
                <img src="images/backgroundHome.png" alt="backgroundHome" />
                <div className="textOverlay">
                    <p className="motto">Descoperă. Trăiește. Îndrăznește.</p>
                    <h1 className="mottoh1">Călătoriile tale, visele noastre</h1>
                    <button className="incepeAventura" type="button">Începe aventura</button>
                </div>
            </div>

            {/* Newsletter */}

            <div className="newsletter">
                <img src="images/backgroundNewsletter.png" alt="backgroundNewsletter" />
                <div className="textNews">
                    <span id="newsletterHead">Rămâi conectat cu comunitatea noastră de călători!</span>
                    <p className="news">Abonează-te la newsletter pentru a primi cele mai noi oferte și sfaturi de călătorie.
                        Rămâi conectat cu aventurile noastre și explorează lumea alături de noi!
                        Descoperă destinații captivante și experiențe de neuitat în fiecare săptămână.</p>
                    <input type="email" name="form_fields[email]" id="form-field-email" placeholder="Email"
                        required aria-required="true" />
                </div>
            </div>
           </div>
    );
}

export default HomeTurism;
