import { useEffect, useState } from "react";
import PassportTabUI from "./ui";
import passportApi from "apis/passport";
import PassportDetailModal from "./modals/detail";
import { openNotification } from "utils/toast.util";
import { ConfirmStatus, ProgressStatus } from "components/pages/status";
import RejectModal from "./modals/reject";
import { useNavigate } from "react-router-dom";
import configs from "configs";
import { useSelector } from "react-redux";

export default function PassportTab() {

    const navigator = useNavigate();
    const userData = useSelector((state: any) => state.user.userData);

    const [passportList, setPassportList] = useState([]);
    const [currentPassport, setCurrentPassport] = useState(null);
    const [modalOpenPassport, setModalOpenPassport] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [rejectOpen, setRejectOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [rejectCurrentPassport, setRejectCurrentPassport] = useState(null);
    const [dataLoading, setDataLoading] = useState(false);

    useEffect(() => {
        getPassports();
    }, [])

    const getPassports = async () => {
        try {
            setDataLoading(true);
            const res = await passportApi.getPassportList();
            if (res.passports) {
                const filteredProposal = res.passports.map((item: any) => {
                    const newStatus = chooseStatus(item.verified);
                    return { ...item, newStatus: newStatus };
                })
                setPassportList(filteredProposal);
                setDataLoading(false);
            }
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

    const handleViewDetailPassport = (passport: any) => {
        setCurrentPassport(() => passport);
        setModalOpenPassport(true);
    }


    const handleConfirmPassport = async (passport: any) => {
        try {
            setLoading(true);
            const res = await passportApi.confirmPassport(passport);

            if (res.passport) {
                const temp: any = passportList.map((item: any) => {
                    if (item._id === res.passport._id) {
                        item = res.passport;
                    }
                    return item;
                })
                const filteredProposal = temp.map((item: any) => {
                    const newStatus = chooseStatus(item.verified);
                    return { ...item, newStatus: newStatus };
                })
                setPassportList(filteredProposal);
            }
            openNotification(res.msg);
            setLoading(false);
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

    const handleConfirmUS = async (passport: any) => {
        try {
            const res = await passportApi.confirmUSPassport(passport, userData);

            if (res.passport) {
                const temp: any = passportList.map((item: any) => {
                    if (item._id === res.passport._id) {
                        item = res.passport;
                    }
                    return item;
                })
                const filteredProposal = temp.map((item: any) => {
                    const newStatus = chooseStatus(item.verified);
                    return { ...item, newStatus: newStatus };
                })
                setPassportList(filteredProposal);
            }
            openNotification(res.msg);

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

    const handleDeletePassport = async (passport: any) => {
        setRejectOpen(true);
        setRejectCurrentPassport(passport);
    }

    const confirmDeletePassport = async () => {
        try {
            setDeleteLoading(true);
            const res = await passportApi.deletePassport(rejectCurrentPassport, rejectReason);
            if (res.passport) {
                const temp: any = passportList.map((item: any) => {
                    if (item._id !== res.passport._id) {
                        return item;
                    }
                })

                let filteredProposal = [];
                if (temp.length! == 0) {
                    filteredProposal = temp.map((item: any) => {
                        const newStatus = chooseStatus(item.verified);
                        return { ...item, newStatus: newStatus };
                    })
                }
                setPassportList(filteredProposal);
            }
            openNotification(res.msg);
            setDeleteLoading(false);
            setRejectOpen(false);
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

    const handleReject = (e: any) => {
        setRejectReason(() => e.target.value);
    }

    const chooseStatus = (status: boolean) => {
        switch (status) {
            case false:
                return <ProgressStatus />
            case true:
                return <ConfirmStatus />
            default:
                return null;
        }
    }

    return (
        <>
            <PassportTabUI
                passports={passportList}
                loading={loading}
                dataLoading={dataLoading}
                deleteLoading={deleteLoading}
                handleViewDetailPassport={handleViewDetailPassport}
                handleConfirmPassport={handleConfirmPassport}
                handleDeletePassport={handleDeletePassport}
                handleConfirmUS={handleConfirmUS}
            />
            <PassportDetailModal
                modalOpenPassport={modalOpenPassport}
                setModalOpenPassport={() => setModalOpenPassport(false)}
                currentPassport={currentPassport}
            />
            <RejectModal
                modalOpen={rejectOpen}
                rejectLoading={deleteLoading}
                setModalOpen={() => setRejectOpen(false)}
                handleRejectReason={handleReject}
                confirmDeletePassport={confirmDeletePassport}
            />
        </>
    )
}