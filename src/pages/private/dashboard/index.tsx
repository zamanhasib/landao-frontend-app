import { useSelector, useDispatch } from "react-redux";
import DashboardUI from "./ui";
import { useEffect, useState } from "react";
import { CloseStatus, ConfirmStatus, ProgressStatus } from "components/pages/status";
import { getAdminBalance } from "apis/admin";
import { getLongVote } from "apis/proposal";
import { actions as userActions } from 'store/user.slice';
import { useNavigate } from "react-router-dom";
import configs from "configs";
import { openNotification } from "utils/toast.util";

export default function Dashboard() {

    const dispatch = useDispatch();
    const navigator = useNavigate();

    const userData = useSelector((state: any) => state.user.userData);
    const [proposalList, setProposalList]  = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        userData.longVotes && getChangedList();
    }, [userData])

    useEffect(() => {
        !!!userData.adminBalance && getAdmin();
    }, [userData._id])

    const getChangedList = () => {
        const filteredProposal = userData.longVotes.map((item: any) => {
            const newType = item.type == 1 ? 'Governance Proposal' : 'Native Token Proposal';
            const newStatus = chooseStatus(item.status);
            const newVotes = item.vote.length;
            const newAgainsts = item?.against?.length || [];
            
            return { ...item, newType: newType, newStatus: newStatus, newVotes: newVotes, newAgainsts:newAgainsts };
        })
        setProposalList(() => filteredProposal);
    }

    const chooseStatus = (status: number) => {
        switch (status) {
            case 0:
                return <ProgressStatus />
            case 1:
                return <ConfirmStatus />
            case 2:
                return <CloseStatus />
            default:
                return null;
        }
    }
    
    const getAdmin = async () => {
        try {
            setLoading(true)
            const adminBalance = await getAdminBalance();

            const newUserData = {
                ...userData,
                adminBalance: adminBalance.balance
            };

            dispatch(userActions.setUserData(newUserData));
            await getLongVotes(newUserData);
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

    const getLongVotes = async (data: any) => {
        try {
            const longVotes = await getLongVote();

            const voteUserData = {
                ...data,
                longVotes: longVotes.proposal
            }
            setLoading(false)
            dispatch(userActions.setUserData(voteUserData));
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
        <DashboardUI
            totalBalance={userData.adminBalance}
            proposalList={proposalList}
            loading={loading}
        />
    )
}