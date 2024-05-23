import React, { useState } from 'react';
import './style.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UserRoutes } from '../backendEndpoints';
import { Pages } from '../Components/Router/router';

const Autentificare = (): JSX.Element => {
    const [password, setPassword] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const navigate = useNavigate();

    const onPasswordChange = (event: any): void => {
        setPassword(event.target.value)
    }

    const onEmailChange = (event: any): void => {
        console.log(event.target.value);
        setEmail(event.target.value);
    }

     const login = (event: any): void => {
        // navigate(Pages.Home);
        // axios.get(PersonRoutes.GET_ALL).then((response: any) => {
        //     console.log(response.data)
        // })

        axios.post(UserRoutes.LOGIN, {
            email: email,
            password: password
        }
        ).then((response: any) => {
            if (response.data) { 
                localStorage.setItem("User",JSON.stringify(response.data))
                navigate(Pages.HomeTurism);
            } else {
                console.error('Login failed:', response.data.message); 
                alert('Login failed. Please check your credentials.');
            }
        }).catch((error: any) => {
            console.error('Login error:', error);
            alert('An error occurred during login. Please try again.');
        });
        

    }

    return (
        <div className="page">
            <div className="Login">
                <h1 className="LoginHead">Autentificare</h1>

                <div className="LoginType">
                    <p className="LoginTitle">Email:</p>
                    <input
                        type="text"
                        name="email"
                        className="form-field"
                        placeholder="Introduceți email-ul"
                        required
                        onChange={onEmailChange}
                    />
                </div>
                <div className="LoginType">
                    <p className="LoginTitle">Parola:</p>
                    <input
                        type="password"
                        name="password"
                        className="form-field"
                        placeholder="Introduceți parola"
                        required
                        onChange={onPasswordChange}
                    />
                </div>
                <button className="LoginButton" type="button" onClick={login}>
                    Autentificare
                </button>
            </div>
        </div>
    );
};

export default Autentificare;
