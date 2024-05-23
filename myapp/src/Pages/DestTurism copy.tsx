import React, { useState } from 'react';
import './style.css'; 
import { User } from '../Models/User';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { OfferRoutes } from '../backendEndpoints';

const DestTurism= () : JSX.Element => {

    // const User : User = JSON.parse(localStorage.getItem("User")||"")
    // console.log(User);

     const [location, filterByDest] = useState<string>('');
                const navigate = useNavigate();

    const onDest = (event: any): void => {
        filterByDest(event.target.value)
                }
    const filterDest = (event:any) : void =>{
        // axios.post(OfferRoutes.FilterDest, {
        //     locatie: location
        // }).then((response: any) => {
        //     if(response.data){
                
        //     }
        // })
        console.log(event.target.value);
    }
    return (
        <div>
             <div className="page">
            <h1 className="destHeader">Destinații</h1>
            {/* <!-- filters --> */}
            <div className="filterSect1">
                <div className="filtBack">
                    {/* <!-- destinatie --> */}
                    <div className="destinatieSlot">
                        <img src="images/pin.png" alt="pin" className="filterPictogram" /><span className="filterChoose">Destinație</span>
                        <input
                        type="destination"
                        name="destination"
                        className="form-field-dest"
                        placeholder="Destinație"
                        required
                        onChange={filterDest}
                    />
                    </div>
                    {/* <!-- check-in --> */}
                    <div className="chInSlot">
                        <img src="images/calendar.png" alt="calendar" className="filterPictogram" /><span className="filterChoose">Check-in</span>
                        {/* <!-- <p className="filterAlt">--,--,--</p> --> */}
                        <input type="date" name="checkIn" className="datePick" />
                    </div>
                    {/* <!-- check-out --> */}
                    <div className="chOutSlot">
                        <img src="images/calendar.png" alt="calendar" className="filterPictogram" /><span className="filterChoose">Check-out</span>
                        {/* <!-- <p className="filterAlt">--,--,--</p> --> */}
                        <input type="date" name="checkOut" className="datePick" />
                    </div>
                    {/* <!-- oaspeti si camere --> */}
                    <div className="filterSlot">
                        <img src="images/room.png" alt="room" className="filterPictogram" /><span className="filterChoose">Oaspeți și
                        camere</span>
                        <p className="filterAlt">2 oaspeți, 1 cameră</p>
                    </div>
                </div>
            </div>

            <div className="filterSect2">
                <div className="filterSlot2">
                    <div className="pret">
                        <span className="filter2Name">Preț: </span> <span className="filter2NumeOption">pe noapte</span>
                        {/* <!-- buton --> */}
                        <div className="filtButton">
                            <span className="Option">20 $ - 500 $ +</span>
                            <img src="images/arrow.png" alt="dropDown" />
                        </div>
                    </div>
                </div>

                <div className="filterSlot2">
                    <div className="filtre">
                        <span className="filter2Name">Filtre</span>
                        {/* <!-- buton --> */}
                        <div className="filtButton">
                            <span className="Option">Alegeți</span>
                            <img src="images/arrow.png" alt="dropDown" />
                        </div>
                    </div>
                </div>

                <div className="filterSlot2">
                    <div className="tipCazare">
                        <span className="filter2Name">Tip de cazare</span>
                        {/* <!-- buton --> */}
                        <div className="filtButton">
                            <span className="Option">Alegeți</span>
                            <img src="images/arrow.png" alt="dropDown" />
                        </div>
                    </div>
                </div>

                <div className="filterSlot2">
                    <div className="evaluare">
                        <span className="filter2Name">Evaluare</span>
                        {/* <!-- buton --> */}
                        <div className="filtButton">
                            <span className="Option">Oricare</span>
                            <img src="images/arrow.png" alt="dropDown" />
                        </div>
                    </div>
                </div>

                <div className="filterSlot2">
                    <div className="locatie">
                        <span className="filter2Name">Locație</span>
                        {/* <!-- buton --> */}
                        <div className="filtButton">
                            <span className="Option">Centru</span>
                            <img src="images/arrow.png" alt="dropDown" />
                        </div>
                    </div>
                </div>
            </div>

            {/* <!-- oferte hotel --> */}
            <div className="oferteHotel">
                <div className="oferta">
                    {/* <!-- 1st sect --> */}
                    <div className="firststSect">
                        <img src="images/centrale.png" alt="centrale" className="hotelPic" />
                    </div>
                    {/* <!-- 2nd sect  --> */}
                    <div className="secndSect">
                        <div className="row">
                            <span className="hotelName">Hotel Centrale </span>
                            <img src="images/heart.png" alt="like" className="heart" />
                        </div>

                        <div className="row">
                            <img src="images/star.png" alt="star" className="star" />
                            <img src="images/star.png" alt="star" className="star" />
                            <img src="images/star.png" alt="star" className="star" />
                            <img src="images/star.png" alt="star" className="star" />
                            <span className="reviewHotel">Hotel</span>
                        </div>

                        <div className="row">
                            <span className="distanta">Milano</span>
                            <img src="images/arrow.png" alt="dropDown" className="dropDownDist" />
                        </div>

                        <div className="row">
                            <span className="reviews">8,4 - Foarte bun (200 opinii)</span>
                            <img src="images/arrow.png" alt="dropDown" className="dropDownReview" />
                        </div>

                    </div>
                    {/* <!-- 3rd sect --> */}
                    <div className="thirdSect">
                        <div className="seeOffer">
                            <span className="pretText">De la </span>
                            <span className="pret">$70</span>
                            <button className="priceButton">Vezi prețurile</button>
                        </div>
                    </div>
                </div>
                <div className="oferta">
                    {/* <!-- 1st sect --> */}
                    <div className="firststSect">
                        <img src="images/sempione.png" alt="sempione" className="hotelPic" />
                    </div>
                    {/* <!-- 2nd sect  --> */}
                    <div className="secndSect">
                        <div className="row">
                            <span className="hotelName">Sempione</span>
                            <img src="images/heart.png" alt="like" className="heart" />
                        </div>

                        <div className="row">
                            <img src="images/star.png" alt="star" className="star" />
                            <img src="images/star.png" alt="star" className="star" />
                            <img src="images/star.png" alt="star" className="star" />
                            <span className="reviewHotel">Hotel</span>
                        </div>

                        <div className="row">
                            <span className="distanta">Milano</span>
                            <img src="images/arrow.png" alt="dropDown" className="dropDownDist" />
                        </div>

                        <div className="row">
                            <span className="reviews">7,8 - Bun  (180 opinii)</span>
                            <img src="images/arrow.png" alt="dropDown" className="dropDownReview" />
                        </div>

                    </div>
                    {/* <!-- 3rd sect --> */}
                    <div className="thirdSect">
                        <div className="seeOffer">
                            <span className="pretText">De la </span>
                            <span className="pret">$65</span>
                            <button className="priceButton">Vezi prețurile</button>
                        </div>
                    </div>
                </div>
                <div className="oferta">
                    {/* <!-- 1st sect --> */}
                    <div className="firststSect">
                        <img src="images/mercurio.png" alt="mercurio" className="hotelPic" />
                    </div>
                    {/* <!-- 2nd sect  --> */}
                    <div className="secndSect">
                        <div className="row">
                            <span className="hotelName">Hotel Mercurio</span>
                            <img src="images/heart.png" alt="like" className="heart" />
                        </div>

                        <div className="row">
                            <img src="images/star.png" alt="star" className="star" />
                            <img src="images/star.png" alt="star" className="star" />
                            <img src="images/star.png" alt="star" className="star" />
                            <span className="reviewHotel">Hotel</span>
                        </div>

                        <div className="row">
                            <span className="distanta">Milano</span>
                            <img src="images/arrow.png" alt="dropDown" className="dropDownDist" />
                        </div>

                        <div className="row">
                            <span className="reviews">7,8 - Bun (78 opinii)</span>
                            <img src="images/arrow.png" alt="dropDown" className="dropDownReview" />
                        </div>

                    </div>
                    {/* <!-- 3rd sect --> */}
                    <div className="thirdSect">
                        <div className="seeOffer">
                            <span className="pretText">De la </span>
                            <span className="pret">$63</span>
                            <button className="priceButton">Vezi prețurile</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    );
}


export default DestTurism;

