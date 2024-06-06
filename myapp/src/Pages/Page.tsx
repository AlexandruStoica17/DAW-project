import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { OfferRoutes } from "../backendEndpoints";
import { Offer } from "../Models/Offer";
import { DateRange, Range } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { format, differenceInDays } from "date-fns";
import "./style.css";

const Page = (): JSX.Element => {
  const { id } = useParams<{ id: string }>();
  const [offer, setOffer] = useState<Offer | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openDate, setOpenDate] = useState<boolean>(false);
  const navigate = useNavigate();
  const [state, setState] = useState<Range[]>([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [numberOfDays, setNumberOfDays] = useState<number | null>(null); // | e folosit pt a alege intre 2 tipuri de date(ex nr sau date)
  const [totalPrice, setTotalPrice] = useState<number | null>(null);
  const [availabilityMessage, setAvailabilityMessage] = useState<string | null>(
    null
  );
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    axios
      .post(OfferRoutes.GetByOfferId, { id: id })
      .then((response) => {
        const offerData = response.data;
        console.log("Offer details:", offerData);

        const modifiedOffer: Offer = {
          ...offerData, //... ia toate proprietatile din offer (sa nu le mai scriem pe toate de mana) si le adauga in noul obiect (aici suprascrie status cu false)
          startDate: offerData.startDate
            ? new Date(offerData.startDate)
            : new Date(),
          endDate: offerData.endDate ? new Date(offerData.endDate) : new Date(), // daca offerData.endDate definit si nu e null => seteaza endDate la new Date(offerData.endDate), daca e null se face data curenta
          status: offerData.status || false,
          perioada: offerData.perioada || "",
          unavailableDates: [],
        };
        setOffer(modifiedOffer);
      })
      .catch((error) => {
        console.error("Error fetching offer details:", error);
        setError("Error fetching offer details");
      });
  }, [id]);

  useEffect(() => {
    if (offer && state[0]?.startDate && state[0]?.endDate) {
      //state[0] elementul din array state (intervalul de date)
      const days = differenceInDays(state[0].endDate, state[0].startDate);
      setNumberOfDays(days);
    }
  }, [offer, state]);

  const handleReservation = () => {
    const startDate = state[0]?.startDate;
    const endDate = state[0]?.endDate;

    if (startDate && endDate && offer) {
      const days = differenceInDays(endDate, startDate);
      setNumberOfDays(days);

      const reservationData = {
        id: offer.id || 0, //daca exista e setat offer.id, daca nu la 0
        startDate: startDate || new Date(),
        endDate: endDate || new Date(),
        status: false,
      };

      setOffer((prevOffer) => ({
        ...prevOffer!,
        status: false,
      }));

      const unavailableDates = state
        .map((range) => range.endDate)
        .filter(Boolean);
      axios
        .post(OfferRoutes.UpdateUnavailableDates, {
          id: offer.id,
          unavailableDates: unavailableDates,
        })
        .then(() => {
          console.log("Unavailable dates updated successfully");
        })
        .catch((error) => {
          console.error("Error updating unavailable dates:", error);
        });

      axios
        .post(OfferRoutes.UpdateDates, reservationData)
        .then((response) => {
          console.log("Reservation successful");
          navigate("/DestTurism");
        })
        .catch((error) => {
          console.error("Error making reservation:", error);
        });
    } else {
      console.error("Invalid start date or end date or offer is null");
    }
  };

  const handleReturn = () => {
    navigate(-1);
  };

  const handleCalculatePrice = () => {
    const startDate = state[0]?.startDate;
    const endDate = state[0]?.endDate;

    if (startDate && endDate && offer) {
      const days = differenceInDays(endDate, startDate);
      setNumberOfDays(days);

      const price = offer.price * days;
      setTotalPrice(price);
    } else {
      console.error("Invalid start date or end date or offer is null");
    }
  };

  const checkUnavailableDates = () => {
    const startDate = state[0]?.startDate;
    const endDate = state[0]?.endDate;

    if (startDate && endDate && offer) {
      const formattedDates = [
        startDate.toISOString().split("T")[0], //imparte dupa T (2023-06-15T00:00:00) si [0] ia prima parte (data)
        endDate.toISOString().split("T")[0],
      ];
      axios
        .post(OfferRoutes.CheckUnavailableDates, {
          id: offer.id,
          dates: formattedDates,
        })
        .then((response) => {
          console.log("Availability check response:", response.data);
          if (response.status === 200) {
            setIsAvailable(true);
            setAvailabilityMessage("Perioada selectată este disponibilă");
          } else {
            setIsAvailable(false);
            setAvailabilityMessage("Oferta indisponibilă");
          }
        })
        .catch((error) => {
          console.error("Error checking unavailable dates:", error);
          setIsAvailable(false);
          setAvailabilityMessage("Oferta indisponibilă");
        });
    } else {
      console.error("Invalid start date or end date or offer is null");
    }
  };

  const handleCheckAvailability = () => {
    checkUnavailableDates();
  };

  if (error) {
    return <div>{error}</div>;
  }

  if (!offer) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="checkPage">
        <img
          src={process.env.PUBLIC_URL + "/images/calendar.png"}
          alt="calendar"
          className="filterPictogram"
        />
        <span
          onClick={() => setOpenDate(!openDate)}
          className="filterChoose"
        >{`${format(
          state[0]?.startDate ?? new Date(),
          "dd/MM/yyyy"
        )} to ${format(
          state[0]?.endDate ?? new Date(),
          "dd/MM/yyyy"
        )}`}</span>{" "}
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
        {numberOfDays !== null && (
          <div>
            <p>Numărul de zile selectate: {numberOfDays}</p>
            {totalPrice !== null && <p>Prețul total: {totalPrice} $</p>}
            <button onClick={handleCalculatePrice}>Calculează prețul</button>
          </div>
        )}
        <div>
          {numberOfDays !== null && (
            <div>
              <button onClick={handleCheckAvailability}>
                Verifică disponibilitatea
              </button>
            </div>
          )}
        </div>
        {availabilityMessage && <p>{availabilityMessage}</p>}
      </div>
      <div className="ofertaPage">
        <div className="firststSect">
          <img
            src={process.env.PUBLIC_URL + "/images/hotel.png"}
            alt={offer.name}
            className="hotelPic"
          />
        </div>

        <div className="secndSect">
          <div className="row">
            <span className="hotelName">{offer.name} </span>
            <img
              src={process.env.PUBLIC_URL + "/images/heart.png"}
              alt="like"
              className="heart"
            />
          </div>

          <div className="row">
            <span className="distanta">Destinație: {offer.location}</span>
            <img
              src={process.env.PUBLIC_URL + "/images/arrow.png"}
              alt="dropDown"
              className="dropDownDist"
            />
          </div>

          <div className="row">
            <span className="reviews">{offer.review} /10</span>
          </div>
          <div className="thirdSect"></div>
        </div>
        <div className="seeOffer">
          <span className="pretText">Pret pe noapte:</span>
          <span className="pret">{offer.price} $</span>
          {isAvailable && (
            <button className="priceButtonPage" onClick={handleReservation}>
              Alege oferta
            </button>
          )}
          <button onClick={handleReturn}>Înapoi</button>
        </div>
      </div>
    </div>
  );
};

export default Page;
