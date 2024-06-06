import { createBrowserRouter } from "react-router-dom";
import { Login } from "../../Pages/Login";
import { Home } from "../../Pages/Home";
import path from "path";
import HomeTurism from "../../Pages/HomeTurism";
import Register from "../../Pages/Register";
import Autentificare from "../../Pages/Autentificare";
import Page from "../../Pages/Page";

export enum Pages {
  Home = "/Home",
  Login = "/Login",
  HomeTurism = "/HomeTurism",
  Autentificare = "/Autentificare",
  Page = "/Page/:id",
}

const routes = [
  {
    path: Pages.Home,
    element: <Home />,
  },
  {
    path: Pages.Login,
    element: <Login />,
  },
  {
    path: "/",
    element: <div></div>,
  },
  {
    path: Pages.HomeTurism,
    element: <HomeTurism />,
  },
  {
    path: Pages.Autentificare,
    element: <Autentificare />,
  },
  {
    path: Pages.Page,
    element: <Page />,
  },
];

export const router = createBrowserRouter(routes);
