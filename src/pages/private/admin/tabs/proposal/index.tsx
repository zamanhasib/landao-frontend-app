import { useEffect, useState } from "react";
import ProposalTabUI from "./ui";
import { confirmProposal, getProposal, getUncofirmedProposal, rejectProposal } from "apis/proposal";
import ProposalDetailModal from "./modals/modal";
import { openNotification } from "utils/toast.util";
import { CloseStatus, ConfirmStatus, ProgressStatus } from "components/pages/status";
import configs from "configs";
import { useNavigate } from "react-router-dom";
import RejectModal from "./modals/reject";

export default function ProposalTab() {

    const [proposalList, setProposalList] = useState([]);
    const [currentProposal, setCurrentProposal] = useState(null);
    const [modalOpenProposal, setModalOpenProposal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [rejectOpen, setRejectOpen] = useState(false);
    const [rejectLoading, setRejectLoading] = useState(false);

    const [dataLoading, setDataLoading] = useState(false);
    const navigator = useNavigate();

    useEffect(() => {
        getProposalList();
    }, [])

    const getProposalList = async () => {
        try {
            setDataLoading(true);
            const res = await getUncofirmedProposal();
            const filteredProposal = res.proposals.map((item: any) => {
                const newType = item.type == 1 ? 'Governance Proposal' : 'Native Token Proposal';
                const newStatus = chooseStatus(item.status);
                const newVotes = item.vote.length;
                const newAgainsts = item.against.length;
                
                return { ...item, newType: newType, newStatus: newStatus, newVotes: newVotes, newAgainsts:newAgainsts };
            })
            setProposalList(() => filteredProposal);
            setDataLoading(false);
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


    const handleViewDetailProposal = (proposal: any) => {
        setCurrentProposal(() => proposal);
        setModalOpenProposal(true);
    }

    const handleConfirmProposal = async (proposal: any) => {
        try {
            setLoading(true);
            const res = await confirmProposal(proposal);
            if (res.proposal) {
                const temp: any = proposalList.map((item: any) => {
                    if (item._id === res.proposal._id) {
                        item = res.proposal;
                    }
                    return item;
                })

                const filteredProposal = temp.map((item: any) => {
                    const newType = item.type == 1 ? 'Governance Proposal' : 'Native Token Proposal';
                    const newStatus = chooseStatus(item.status);
                    const newVotes = item.vote.length;
                    const newAgainsts = item.against.length;

                    return { ...item, newType: newType, newStatus: newStatus, newVotes: newVotes, newAgainsts:newAgainsts };
                })
                setProposalList(filteredProposal);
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

    const handleRejectProposal = async (proposal: any) => {
        setRejectOpen(true);
        setCurrentProposal(() => proposal);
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

    const confirmDeleteProposal = async () => {
        try {
            setRejectLoading(true);
            const res = await rejectProposal(currentProposal, rejectReason);
            if (res.proposal) {
                const temp: any = proposalList.filter((item: any) => {
                    return item._id !== res.proposal._id;
                });

                const filteredProposal = temp.map((item: any) => {
                    const newType = item.type == 1 ? 'Governance Proposal' : 'Native Token Proposal';
                    const newStatus = chooseStatus(item.status);
                    const newVotes = item.vote.length;
                    const newAgainsts = item.against.length;

                    return { ...item, newType: newType, newStatus: newStatus, newVotes: newVotes, newAgainsts:newAgainsts };
                })

                setProposalList(filteredProposal);

            }
            openNotification(res.msg);
            setRejectLoading(false);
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



    return (
        <>
            <ProposalTabUI
                proposals={proposalList}
                loading={loading}
                dataLoading={dataLoading}
                handleViewDetailProposal={handleViewDetailProposal}
                handleConfirmProposal={handleConfirmProposal}
                handleRejectProposal={handleRejectProposal}
            />
            <ProposalDetailModal
                currentProposal={currentProposal}
                modalOpenProposal={modalOpenProposal}
                setModalOpenProposal={() => setModalOpenProposal(false)}
            />
            <RejectModal
                confirmDeleteProposal={confirmDeleteProposal}
                handleRejectReason={(e: any) => setRejectReason(e.target.value)}
                modalOpen={rejectOpen}
                rejectLoading={rejectLoading}
                setModalOpen={() => setRejectOpen(false)}
            />
        </>
    )
}