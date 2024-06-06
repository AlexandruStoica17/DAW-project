import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./Pages/Header";
import Register from "./Pages/Register";
import Footer from "./Pages/Footer";
import "./style.css";
import Autentificare from "./Pages/Autentificare";
import HomeTurism from "./Pages/HomeTurism";
import DestTurism from "./Pages/DestTurism";
import GeolocationComponent from "./Components/Geolocation";
import Page from "./Pages/Page";

const App = (): JSX.Element => {
  return (
    <GeolocationComponent>
      <Router>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/autentificare" element={<Autentificare />} />
            <Route path="/HomeTurism" element={<HomeTurism />} />
            <Route path="/DestTurism" element={<DestTurism />} />
            <Route path="/Page/:id" element={<Page />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </GeolocationComponent>
  );
};

export default App;
