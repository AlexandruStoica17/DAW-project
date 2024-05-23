import React, { useState } from 'react';
import './style.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UserRoutes } from '../backendEndpoints';
import { Pages } from "../Components/Router/router";

export const Register = (): JSX.Element => {
    const [email, setEmail] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [successMessage, setSuccessMessage] = useState<string>("");

    const navigate = useNavigate();

    const onEmailChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        setEmail(event.target.value);
    } 

    const onUsernameChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        setUsername(event.target.value);
    }

    const onPasswordChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        setPassword(event.target.value);
    }

    const register = async (event: React.MouseEvent<HTMLButtonElement>): Promise<void> => {
        event.preventDefault();

     
        setErrorMessage("");
        setSuccessMessage("");

   
        if (!username || !email || !password) {
            setErrorMessage("Toate câmpurile sunt obligatorii.");
            return;
        }

        try {
            const response = await axios.post(UserRoutes.insert, {
                username,
                email,
                password
            });

            if (response.status === 200 || response.status === 201) {
                setSuccessMessage("Înregistrare reușită!");
                setTimeout(() => {
                    navigate(Pages.HomeTurism); 
                }, 2000); 
            } else {
                setErrorMessage("A apărut o eroare la înregistrare. Te rugăm să încerci din nou.");
            }
        } catch (error) {
            console.error("Eroare la înregistrare:", error);
            setErrorMessage("A apărut o eroare la înregistrare. Te rugăm să încerci din nou.");
        }
    }

    return (
        <div className='page'>
            <div className="Register">
                <h1 className="RegHead">Înregistrează-te</h1>
                {errorMessage && <div className="error-message">{errorMessage}</div>}
                {successMessage && <div className="success-message">{successMessage}</div>}
                <div className="RegTipe">
                    <p className="RegTitle">Nume de utilizator:</p>
                    <input 
                        type="text" 
                        name="username" 
                        className="form-field" 
                        placeholder="nume de utilizator" 
                        required 
                        onChange={onUsernameChange} 
                    />
                </div>
                <div className="RegTipe">
                    <p className="RegTitle">Email:</p>
                    <input 
                        type="email" 
                        name="email" 
                        className="form-field" 
                        placeholder="email" 
                        required 
                        onChange={onEmailChange} 
                    />
                </div>
                <div className="RegTipe">
                    <p className="RegTitle">Parola:</p>
                    <input 
                        type="password" 
                        name="password" 
                        className="form-field" 
                        placeholder="parola" 
                        required 
                        onChange={onPasswordChange} 
                    />
                </div>
                <button 
                    className="RegButton" 
                    type="button" 
                    onClick={register}
                >
                    Înregistrează-te
                </button>
                <p className="RegForgot">Ai deja cont? <a href="/autentificare" className="RegFrgt">Autentifică-te!</a></p>
            </div>
        </div>
    );
};

export default Register;
