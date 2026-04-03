import { againstProposal, getProposal, voteProposal } from "apis/proposal";
import ProposalPageUI from "./ui";
import { useEffect, useState } from "react";
import ProposalDetailModal from "./modal";
import { useSelector, useDispatch } from "react-redux";
import { openNotification } from "utils/toast.util";
import { CloseStatus, ConfirmStatus, ProgressStatus } from "components/pages/status";
import { useNavigate } from "react-router-dom";
import configs from "configs";
import { actions as userActions } from 'store/user.slice';

export default function ProposalPage() {

    const navigator = useNavigate();
    const dispatch = useDispatch();

    const [proposalList, setProposalList] = useState([]);
    const [currentProposal, setCurrentProposal] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const userData = useSelector((state: any) => state.user.userData);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        !!!userData.proposals ? getProposalList() : setProposalList(() => userData.proposals);
    }, [userData])

    const getProposalList = async () => {
        setLoading(true);
        const res = await getProposal();
        const filteredProposal = res.proposals.map((item: any) => {
            const newType = item.type == 1 ? 'Governance Proposal' : 'Native Token Proposal';
            const newStatus = chooseStatus(item.status);
            const newVotes = item.vote.length;
            const newAgainsts = item.against.length;
            return { ...item, newType: newType, newStatus: newStatus, newVotes: newVotes, newAgainsts: newAgainsts };
        })
        setProposalList(() => filteredProposal);

        const updatedUserData = {
            ...userData,
            proposals: filteredProposal
        };

        dispatch(userActions.setUserData(updatedUserData));

        setLoading(false);
    }

    const handleViewDetail = (proposal: any) => {
        setCurrentProposal(() => proposal);
        setModalOpen(true);
    }

    const doVote = async (proposal: any) => {
        try {
            if (proposal.status == 1) {
                if (proposal.type == 1) {
                    if (userData.balance.LGT == 0) {
                        return openNotification(`You don't have LGT`);
                    }

                    const res = await voteProposal(proposal, userData.payment.ethWallet.address, proposal.vote, proposal.against, proposal.type);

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
                            return { ...item, newType: newType, newStatus: newStatus, newVotes: newVotes, newAgainsts: newAgainsts };
                        })
                        setProposalList(filteredProposal);
                    }
                    openNotification(res.msg);
                }

                if (proposal.type == 2) {
                    if (userData.balance.LNT == 0) {
                        return openNotification(`You don't have LNT`);
                    }

                    const res = await voteProposal(proposal, userData.payment.ethWallet.address, proposal.vote, proposal.against, proposal.type);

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
                            return { ...item, newType: newType, newStatus: newStatus, newVotes: newVotes, newAgainsts: newAgainsts };
                        })
                        setProposalList(filteredProposal);
                    }
                    openNotification(res.msg);
                }
            } else {
                if (proposal.status === 0) {
                    return openNotification('Proposal still on progress')
                }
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

    const doAgainst = async (proposal: any) => {
        try {
            if (proposal.status == 1) {
                if (proposal.type == 1) {
                    if (userData.balance.LGT == 0) {
                        return openNotification(`You don't have LGT`);
                    }

                    const res = await againstProposal(proposal, userData.payment.ethWallet.address, proposal.vote, proposal.against, proposal.type);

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
                            return { ...item, newType: newType, newStatus: newStatus, newVotes: newVotes, newAgainsts: newAgainsts };
                        })
                        setProposalList(filteredProposal);
                    }
                    openNotification(res.msg);
                }

                if (proposal.type == 2) {
                    if (userData.balance.LNT == 0) {
                        return openNotification(`You don't have LNT`);
                    }

                    const res = await againstProposal(proposal, userData.payment.ethWallet.address, proposal.vote, proposal.against, proposal.type);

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
                            return { ...item, newType: newType, newStatus: newStatus, newVotes: newVotes, newAgainsts: newAgainsts };
                        })
                        setProposalList(filteredProposal);
                    }
                    openNotification(res.msg);
                }
            } else {
                if (proposal.status === 0) {
                    return openNotification('Proposal still on progress')
                }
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


    return (
        <>
            <ProposalPageUI
                proposalList={proposalList}
                handleViewDetail={handleViewDetail}
                voteProposal={doVote}
                againstProposal={doAgainst}
                loading={loading}
            />
            <ProposalDetailModal
                modalOpen={modalOpen}
                setModalOpen={() => setModalOpen(false)}
                currentProposal={currentProposal}
            />
        </>
    )
}