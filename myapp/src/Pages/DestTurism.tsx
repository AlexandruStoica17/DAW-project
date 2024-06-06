import React, { useEffect, useState } from "react";
import "./style.css";
import { User } from "../Models/User";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { OfferRoutes } from "../backendEndpoints";
import { Offer } from "../Models/Offer";
import { DateRange, Range } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { format } from "date-fns";

const DestTurism = (): JSX.Element => {
  // const User : User = JSON.parse(localStorage.getItem("User")||"")
  // console.log(User);
  const [openDate, setOpenDate] = useState(false);
  const [state, setState] = useState<Range[]>([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const [location, filterByDest] = useState<string>("");
  const navigate = useNavigate();

  const [oferte, setOferte] = useState<Offer[]>([]);

  const onDest = (event: any): void => {
    filterByDest(event.target.value);
  };

  useEffect(() => {
    axios.get(OfferRoutes.GetAll).then((response) => {
      setOferte(response.data);
      console.log(response.data);
    });
  }, []);

  const chooseOffer = (id: number) => {
    axios
      .post(OfferRoutes.GetByOfferId, { id: id })
      .then((response) => {
        const offer = response.data;
        console.log("Offer details:", offer);
        navigate(`/Page/${id}`, { state: { offer } });
      })
      .catch((error) => {
        console.error("Error fetching offer details:", error);
      });
  };

  const showOffer = (Offer: Offer) => {
    return (
      <div>
        <div className="oferta">
          <div className="firststSect">
            <img src={Offer.url} alt={Offer.name} className="hotelPic" />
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
              <span className="distanta">Destinație: {Offer.location}</span>
              <img
                src="images/arrow.png"
                alt="dropDown"
                className="dropDownDist"
              />
            </div>

            <div className="row">
              <span className="reviews">{Offer.review} /10</span>
            </div>
            <div className="thirdSect"></div>
          </div>
          <div className="seeOffer">
            <span className="pretText">De la </span>
            <span className="pret">{Offer.price} $</span>
            <button
              className="priceButton"
              onClick={() => chooseOffer(Offer.id)}
            >
              Vezi prețurile
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="page">
        <h1 className="destHeader">Destinații</h1>
        <div className="filterSect1">
          <div className="filtBack">
            <div className="destinatieSlot">
              <img src="images/pin.png" alt="pin" className="filterPictogram" />
              <span className="filterChoose">Destinație</span>
              <input
                type="destination"
                name="destination"
                className="form-field-dest"
                placeholder="Destinație"
                required
                onChange={onDest}
              />
            </div>

            <div className="check">
              <img
                src="images/calendar.png"
                alt="calendar"
                className="filterPictogram"
              />
              <span
                onClick={() => setOpenDate(!openDate)}
                className="filterChoose"
              >{`${format(
                state[0].startDate ?? new Date(),
                "dd/MM/yyyy"
              )} to ${format(
                state[0].endDate ?? new Date(),
                "dd/MM/yyyy"
              )}`}</span>
              <div className="dateRange">
                {openDate && (
                  <DateRange
                    editableDateInputs={true}
                    onChange={(item) => setState([item.selection])}
                    moveRangeOnFirstSelection={false}
                    ranges={state}
                    className="dateCalendar"
                  />
                )}
              </div>
            </div>

            <div className="filterSlot">
              <img
                src="images/room.png"
                alt="room"
                className="filterPictogram"
              />
              <span className="filterChoose">Oaspeți și camere</span>
              <p className="filterAlt">2 oaspeți, 1 cameră</p>
            </div>
          </div>
        </div>

        <div className="filterSect2">
          <div className="filterSlot2">
            <div className="pret">
              <span className="filter2Name">Preț: </span>{" "}
              <span className="filter2NumeOption">pe noapte</span>
              <div className="filtButton">
                <span className="Option">20 $ - 500 $ +</span>
                <img src="images/arrow.png" alt="dropDown" />
              </div>
            </div>
          </div>

          <div className="filterSlot2">
            <div className="filtre">
              <span className="filter2Name">Filtre</span>

              <div className="filtButton">
                <span className="Option">Alegeți</span>
                <img src="images/arrow.png" alt="dropDown" />
              </div>
            </div>
          </div>

          <div className="filterSlot2">
            <div className="tipCazare">
              <span className="filter2Name">Tip de cazare</span>

              <div className="filtButton">
                <span className="Option">Alegeți</span>
                <img src="images/arrow.png" alt="dropDown" />
              </div>
            </div>
          </div>

          <div className="filterSlot2">
            <div className="evaluare">
              <span className="filter2Name">Evaluare</span>

              <div className="filtButton">
                <span className="Option">Oricare</span>
                <img src="images/arrow.png" alt="dropDown" />
              </div>
            </div>
          </div>

          <div className="filterSlot2">
            <div className="locatie">
              <span className="filter2Name">Locație</span>

              <div className="filtButton">
                <span className="Option">Centru</span>
                <img src="images/arrow.png" alt="dropDown" />
              </div>
            </div>
          </div>
        </div>
        {oferte
          .filter((offer) =>
            offer.location.toLowerCase().includes(location.toLowerCase().trim())
          )
          .map((offer) => showOffer(offer))}
      </div>
    </div>
  );
};

export default DestTurism;
