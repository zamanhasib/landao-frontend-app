import Flex from "components/basic/flex";
import { Tab, TabContent, TabHeader, TabList } from "components/basic/tab";
import { Span } from "components/basic/text";
import NewsSidebar from "components/pages/sidebar/news";
import { useState } from "react";
import ProposalTab from "./tabs/proposal";
import PassportTab from "./tabs/passport";
import NewsTab from "./tabs/news";

export default function AdminUI() {

    const [activeTab, setActiveTab] = useState(0);

    const changeActiveTab = (index: number) => {
        setActiveTab(() => index);
    }

    return (
        <Flex $style={{
            w: "100%",
            p: "2rem 1rem 1rem 1rem"
        }}>
            <Tab>
                <TabList>
                    <TabHeader onClick={() => changeActiveTab(0)} isActive={0 === activeTab}>
                        <Span>Proposals</Span>
                    </TabHeader>
                    <TabHeader onClick={() => changeActiveTab(1)} isActive={1 === activeTab}>
                        <Span>Passports</Span>
                    </TabHeader>
                    <TabHeader onClick={() => changeActiveTab(2)} isActive={2 === activeTab}>
                        <Span>News</Span>
                    </TabHeader>
                </TabList>
                <TabContent isActive={0 === activeTab}>
                    <ProposalTab />
                </TabContent>
                <TabContent isActive={1 === activeTab}>
                    <PassportTab />
                </TabContent>
                <TabContent isActive={2 === activeTab}>
                    <NewsTab/>
                </TabContent>
            </Tab>
            <NewsSidebar />
        </Flex>
    )
}