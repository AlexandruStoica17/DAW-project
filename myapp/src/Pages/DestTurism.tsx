import React, { useEffect, useState } from 'react';
import './style.css'; 
import { User } from '../Models/User';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { OfferRoutes } from '../backendEndpoints';
import { Offer } from '../Models/Offer';

const DestTurism= () : JSX.Element => {

    // const User : User = JSON.parse(localStorage.getItem("User")||"")
    // console.log(User);

     const [location, filterByDest] = useState<string>('');
                const navigate = useNavigate();

    const [oferte, setOferte] = useState<Offer[]>([]);

    const onDest = (event: any): void => {
        filterByDest(event.target.value)
                }
   
    useEffect(() => {
        axios.get(OfferRoutes.GetAll).then((response) => {
            setOferte(response.data)
        console.log(response.data)       })
    },[]);


    const showOffer = (Offer: Offer )=>{
        return  <div>
             <div className="oferta">
                  
                  <div className="firststSect">
                      <img src="images/centrale.png" alt="centrale" className="hotelPic" />
                  </div>
         
                  <div className="secndSect">
                      <div className="row">
                          <span className="hotelName">{Offer.name} </span>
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
                          <span className="distanta">{Offer.location}</span>
                          <img src="images/arrow.png" alt="dropDown" className="dropDownDist" />
                      </div>

                      <div className="row">
                          <span className="reviews">{Offer.review}</span>
                          <img src="images/arrow.png" alt="dropDown" className="dropDownReview" />
                      </div>

                  </div>
                  </div>
        </div>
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
                        onChange={onDest}
                    />
                    </div>
                  
                    <div className="chInSlot">
                        <img src="images/calendar.png" alt="calendar" className="filterPictogram" /><span className="filterChoose">Check-in</span>
                        {/* <!-- <p className="filterAlt">--,--,--</p> --> */}
                        <input type="date" name="checkIn" className="datePick" />
                    </div>
                  
                    <div className="chOutSlot">
                        <img src="images/calendar.png" alt="calendar" className="filterPictogram" /><span className="filterChoose">Check-out</span>
                        {/* <!-- <p className="filterAlt">--,--,--</p> --> */}
                        <input type="date" name="checkOut" className="datePick" />
                    </div>
                   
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
            {oferte.filter(offer=>offer.name.includes("Centrale")).map(offer=> showOffer(offer))}
                   </div>
        </div>
    );
}


export default DestTurism;

