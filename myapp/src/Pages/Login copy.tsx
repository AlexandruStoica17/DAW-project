import { Button, TextField } from "@mui/material"
import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";
import { Pages } from "../Components/Router/router";
import { PersonRoutes } from "../backendEndpoints";
import { CustomCard } from "../Components/Card";
import { Person } from "../Models/Person";
import "./style.css"
import { User } from "../Models/User";

export const Register = (): JSX.Element => {
    const [passsword, setPassword] = React.useState<string>("");
    const [username, setUsername] = React.useState<string>("");
    const [user, setUser] = React.useState<User[]>([])
    const navigate = useNavigate();

    const onPasswordChange = (event: any): void => {
        setPassword(event.target.value)
    }

    const onUsernameChange = (event: any): void => {
        console.log(event.target.value);
        setUsername(event.target.value);
    }

    const login = (event: any): void => {
        // navigate(Pages.Home);
        // axios.get(PersonRoutes.GET_ALL).then((response: any) => {
        //     console.log(response.data)
        // })

        axios.post(PersonRoutes.LOGIN, {
            username: username,
            password: passsword
        }).then((response: any) => {
            if (response.data != '') {
                navigate(Pages.Home);
            }
        })

    }

    const renderCardList = (): JSX.Element[] => {
        return user.map((user: User) =>
            <CustomCard title={user.username} description={"Description 1"} />
        )
    }

    return <div>
        <TextField id="outlined-basic"  label="Outlined" variant="outlined" onChange={onUsernameChange} />
        <TextField id="outlined-basic" label="Outlined" variant="outlined" onChange={onPasswordChange} />
        <Button style={{position:"relative", left:500}} className="home" variant="contained" onClick={login}>Contained</Button>



        {/* {...renderCardList()} */}
    </div>
}