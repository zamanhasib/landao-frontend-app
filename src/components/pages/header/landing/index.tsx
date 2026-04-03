import { useDispatch } from "react-redux";
import { actions as appActions } from "store/app.slice";
import LandingHeaderUI from "./ui";
import Cookies from 'js-cookie';
import { useEffect, useState } from "react";

export const LandingHeader = () => {

    const dispatch = useDispatch();
    const [loginStatus, setLoginStatus] = useState(false);
    const cookieValue = Cookies.get('token');

    useEffect(() => {
        cookieValue && setLoginStatus(true);
    }, [cookieValue])

    const handleClick = () => {
        dispatch(appActions.toggleLand());
    };

    return (
        <LandingHeaderUI 
            handleMenu={handleClick} 
            loginStatus={loginStatus}
        />
    )
}