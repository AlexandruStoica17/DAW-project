import { Button } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { Pages } from "../Components/Router/router";
import axios from "axios";
import { PersonRoutes, UserRoutes } from "../backendEndpoints";

export const Home = (): JSX.Element => {
    const navigate = useNavigate();

    const onClick = (event: any): void => {
      //  navigate(Pages.Login)
    //   axios.get(PersonRoutes.getMessage).then((response)=>{ //.then in caz ca returneaza cv
    //     console.log(response);
    //   })
    // axios.post(UserRoutes.insert,{
    //     id:4,
    //     username: "Ana",
    //     email: "ana@gmail.com",
    //     password : "1234",
    // })
    }

    return <div>
        <Button variant="contained" onClick={onClick} >Go to Login</Button>
    </div>
}