import { useState } from "react";
import VerifyPageUI from "./ui";
import { openNotification } from "utils/toast.util";
import { useSelector } from "react-redux";
import { verifyAuth } from "apis/auth";
import { useNavigate } from "react-router-dom";
import configs from "configs";

export default function VerifyPage() {

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [description, setDescription] = useState('');
    const [front, setFront] = useState(null);
    const [back, setBack] = useState(null);
    const userData = useSelector((state: any) => state.user.userData);
    const navigator = useNavigate();

    const [isLoading, setIsLoading] = useState(false);

    const handleFullName = (e: any) => {
        setFullName(() => e.target.value)
    }

    const handleEmail = (e: any) => {
        setEmail(() => e.target.value)
    }

    const handleDescription = (e: any) => {
        setDescription(() => e.target.value)
    }

    const handleFront = (image: any) => {
        setFront(() => image)
    }

    const handleBack = (image: any) => {
        setBack(() => image)
    }

    const handleConfirm = async (e: any) => {
        try {
            e.preventDefault();
            if (!!fullName && !!email && !!description && !!front && !!back) {
                setIsLoading(() => true);
                const formData = new FormData();
                formData.append('id', userData._id);
                formData.append('files', front);
                formData.append('files', back);
                formData.append('fullName', fullName);
                formData.append('email', email);
                formData.append('description', description);
                formData.append('userData', JSON.stringify(userData));
                const res = await verifyAuth(formData);
                openNotification(res.msg);
            } else {
                openNotification('All Filed Required !');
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

    return (
        <VerifyPageUI
            handleFullName={handleFullName}
            handleEmail={handleEmail}
            handleDescription={handleDescription}
            handleFront={handleFront}
            handleBack={handleBack}
            handleConfirm={handleConfirm}
            isLoading={isLoading}
        />
    )
}