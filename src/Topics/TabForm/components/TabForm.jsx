import { React, useState } from "react"
import Profile from "./Profile"
import Settings from "./Settings"
import Interests from "./Interest"

const TabForm = () => {

    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        {
            label: "Profile",
            component: <Profile />
        },
        {
            label: "Interests",
            component: <Interests />
        },
        {
            label: "Settings",
            component: <Settings />
        },
    ];

    const handleTabClick = (index) => {
        setActiveTab(index);
    };

    const activeTabComponent = tabs[activeTab]?.component;

    return (
        <div>
            <div className="tab-container">
                {tabs?.map((tab, index) => (
                    <div key={index} className="tab-heading" onClick={() => handleTabClick(index)}>{tab.label}</div>
                ))}
            </div>

            <div className="tab-body">
                {activeTabComponent}
            </div>
        </div>
    )
}

export default TabForm