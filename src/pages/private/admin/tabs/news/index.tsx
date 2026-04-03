import { useState } from "react";
import NewsTabUI from "./ui";
import { addNews } from "apis/news";
import { openNotification } from "utils/toast.util";

export default function NewsTab() {

    const [newsTitle, setNewsTitle] = useState('');
    const [newsDescription, setNewsDescription] = useState('');
    const [loading, setLoading] = useState(false);

    const confirmAdd = async () => {
        setLoading(true);
        const res = await addNews(newsTitle, newsDescription);

        openNotification(res.msg);
        setLoading(false);
    }

    return (
        <NewsTabUI
            handleTitle={(e:any) => setNewsTitle(e.target.value)}
            handleDescription={(e:any) => setNewsDescription(e.target.value)}
            confirmAdd={confirmAdd}
            loading={loading}
        />
    )
}