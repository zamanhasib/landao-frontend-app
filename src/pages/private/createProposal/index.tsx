import { useEffect, useState } from "react";
import CreateProposalPageUI from "./ui";
import { openNotification } from "utils/toast.util";
import { createProposal } from "apis/proposal";
import { useSelector } from "react-redux";
import paymentApi from "apis/payment";
import { useNavigate } from "react-router-dom";
import configs from "configs";

export default function CreateProposalPage() {

    const [proposalName, setProposalName] = useState('');
    const [proposalDescription, setProposalDescription] = useState('');
    const [proposalImage, setProposalImage] = useState(null);
    const [proposalType, setProposalType] = useState(1);
    const [lgtBalance, setLGTBalance] = useState(0);
    const [lntBalance, setLNTBalance] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    const navigator = useNavigate();

    const userData = useSelector((state: any) => state.user.userData);

    useEffect(() => {
        getLGTBalance();
        getLNTBalance();
    }, [])

    const handleProposalName = (e: any) => {
        setProposalName(() => e.target.value);
    }

    const handleProposalDescription = (e: any) => {
        setProposalDescription(() => e.target.value);
    }

    const handleProposalImage = (image: any) => {
        setProposalImage(() => image);
    }

    const handleProposalType = (e: any) => {
        setProposalType(() => e.target.value);
    }

    const handleConfirm = async () => {
        try {
            const formData = new FormData();

            setIsLoading(() => true);
            if (proposalType == 1 && (lgtBalance == 0)) {
                setIsLoading(() => false);
                return openNotification('You need to have at least 1 LGT to create a proposal');
            }

            if (proposalType == 2 && (lntBalance == 0)) {
                setIsLoading(() => false);
                return openNotification('You need to have at least 1 LNT to create a proposal');
            }

            if (!!proposalName && !!proposalDescription && !!proposalImage) {
                formData.append('id', userData._id);
                formData.append('proposalName', proposalName);
                formData.append('proposalDescription', proposalDescription);
                formData.append('proposalImage', proposalImage);
                formData.append('proposalType', proposalType.toString());
                formData.append('userData', JSON.stringify(userData));
                const res = await createProposal(formData);
                openNotification(res.msg);
            } else {
                openNotification('All field required!');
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

    const getLNTBalance = async () => {
        try {
            const res = await paymentApi.get.getLNTBalance(userData);
            setLNTBalance(() => res.balance)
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

    const getLGTBalance = async () => {
        try {
            const res = await paymentApi.get.getLGTBalance(userData);
            setLGTBalance(() => res.balance)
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
        <CreateProposalPageUI
            handleProposalName={handleProposalName}
            handleProposalDescription={handleProposalDescription}
            handleProposalImage={handleProposalImage}
            handleProposalType={handleProposalType}
            handleConfirm={handleConfirm}
            isLoading={isLoading}
        />
    )
}