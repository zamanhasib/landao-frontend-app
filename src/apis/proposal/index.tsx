import axios from "axios";
import configs from "configs";

export const createProposal = async (formData: any) => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PRPOSAL_PREFIX +
        configs.serverConfigs.serverPath.CREATE_PREFIX,
        formData
    )
    if (res.status === 200) {
        return res.data;
    }

}

export const getProposal = async () => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PRPOSAL_PREFIX +
        configs.serverConfigs.serverPath.GET_PREFIX
    )
    if (res.status === 200) {
        return res.data;
    }

}

export const getUncofirmedProposal = async () => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PRPOSAL_PREFIX +
        configs.serverConfigs.serverPath.GET_PREFIX +
        configs.serverConfigs.serverPath.UNCONFIRM_PREFIX
    )
    if (res.status === 200) {
        return res.data;
    }

}

export const confirmProposal = async (currentProposal: any) => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PRPOSAL_PREFIX +
        configs.serverConfigs.serverPath.UPDATE_PREFIX,
        {
            currentProposal: currentProposal
        }
    )
    if (res.status === 200) {
        return res.data;
    }

}

export const voteProposal = async (proposal: any, address: string, vote: Array<string>, against: Array<string>, type: number) => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PRPOSAL_PREFIX +
        configs.serverConfigs.serverPath.VOTE_PREFIX,
        {
            proposal: proposal,
            address: address,
            type: type,
            vote: vote,
            against: against,
        }
    )


    if (res.status === 200) {
        return res.data;
    }

}

export const againstProposal = async (proposal: any, address: string, vote: Array<string>, against: Array<string>, type: number) => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PRPOSAL_PREFIX +
        configs.serverConfigs.serverPath.AGAINST_PREFIX,
        {
            proposal: proposal,
            address: address,
            type: type,
            vote: vote,
            against: against,
        }
    )


    if (res.status === 200) {
        return res.data;
    }

}

export const getLongVote = async () => {
    const res = await axios.post(
        configs.serverConfigs.serverPath.PRPOSAL_PREFIX +
        configs.serverConfigs.serverPath.LONG_PREFIX
    )

    if (res.status === 200) {
        return res.data;
    }

}

export const rejectProposal = async (proposal: any, reason: string) => {
    const res = await axios.post(configs.serverConfigs.serverPath.PRPOSAL_PREFIX +
        configs.serverConfigs.serverPath.DELETE_PREFIX,
        {
            proposal: proposal,
            reason: reason
        })
    if (res.status === 200) {
        return res.data;
    }
}