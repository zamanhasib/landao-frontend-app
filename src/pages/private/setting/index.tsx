import { useState } from "react";
import SettingPageUI from "./ui";
import { doChange, doChangePassword } from "apis/auth";
import { useDispatch, useSelector } from "react-redux";
import { openNotification } from "utils/toast.util";
import { actions as userActions } from "store/user.slice";
import { useNavigate } from "react-router-dom";
import configs from "configs";

export default function SettingPage() {

    const [profileImage, setProfileImage] = useState(null);
    const [fullName, setFullName] = useState('');
    const [userJob, setUserJob] = useState('');
    const [userBio, setUserBio] = useState('');
    const [password, setPassword] = useState('');
    const [cpassword, setCpassword] = useState('');
    const userData = useSelector((state: any) => state.user.userData);
    const navigator = useNavigate();

    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingPassword, setIsLoadingPassword] = useState(false);

    const dispatch = useDispatch();

    const handleProfileImage = (image: any) => {
        setProfileImage(() => image);
    }

    const handleFullName = (e: any) => {
        setFullName(() => e.target.value);
    }

    const handleUserJob = (e: any) => {
        setUserJob(() => e.target.value);
    }

    const handleUserBio = (e: any) => {
        setUserBio(() => e.target.value);
    }

    const handlePassword = (e: any) => {
        setPassword(() => e.target.value);
    }

    const handleCpassword = (e: any) => {
        setCpassword(() => e.target.value);
    }

    const handleConfirm = async (e: any) => {
        try {
            e.preventDefault();
            setIsLoading(() => true);
            const formData = new FormData();
            if (!!profileImage && !!fullName && !!userJob && !!userBio) {
                formData.append('id', userData._id);
                formData.append('profileImage', profileImage);
                formData.append('fullName', fullName);
                formData.append('userJob', userJob);
                formData.append('userBio', userBio);
                const res = await doChange(formData);
                setUser(res.user);
                openNotification(res.msg);
            } else {
                openNotification("All Field required !!");
            }
            setIsLoading(() => false);
        } catch (err: any) {
            switch (err.response.data.msg) {
                case 'TOKEN IS INVALID':
                    navigator(configs.appConfigs.appPath.SIGNIN_PREFIX);
                    openNotification('Token is invalid.')
                    break;
                default:
                    openNotification(err.response.data.msg)
                    break;
            }
        }
    }

    const handleConfirmPassword = async (e: any) => {
        e.preventDefault();
        setIsLoadingPassword(() => true);
        if (!!password && !!cpassword) {
            if (password === cpassword) {
                const res = await doChangePassword(userData._id, cpassword);
                openNotification(res.msg);

            } else {
                openNotification('Please confirm your password !')
            }
        } else {
            openNotification("Please enter your password!!");
        }
        setIsLoadingPassword(() => false);

    }

    const setUser = (userData: any) => {
        dispatch(userActions.setUserData(userData));
    };

    return (
        <SettingPageUI
            handleProfileImage={handleProfileImage}
            handleFullName={handleFullName}
            handleUserJob={handleUserJob}
            handleUserBio={handleUserBio}
            handlePassword={handlePassword}
            handleCpassword={handleCpassword}
            handleConfirm={handleConfirm}
            handleConfirmPassword={handleConfirmPassword}
            isLoading={isLoading}
            isLoadingPassword={isLoadingPassword}
        />
    )
}