import { React, useState } from "react"
import Profile from "./Profile"
import Settings from "./Settings"
import Interests from "./Interest"

const TabForm = () => {

    const [activeTab, setActiveTab] = useState(0);
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        email: '',
        interest: ['coding', 'music'],
        theme: 'dark'
    });

    const [errors, setErrors] = useState({
        name: '',
        age: '',
        email: '',
        interest: ''
    });

    const tabs = [
        {
            label: "Profile",
            component: Profile,
            validate: () => {

                let err = {}

                if (!formData.name || formData.name.length < 2) {
                    err.name = 'Name is required and should be at least 2 characters'
                }

                if (!formData.age || formData.age < 18) {
                    err.age = 'Age is required and should be at least 18'
                }
                if (!formData.email || formData.email.length < 5) {
                    err.email = 'Email is required and should be valid'
                }

                setErrors(err)

                return err.name || err.age || err.email ? false : true
            }
        },
        {
            label: "Interests",
            component: Interests,
            validate: () => {

                let err = {}

                if (!formData.interest || formData.interest.length === 0) {

                    err.interest = 'Interest is required'
                }

                setErrors(err)

                return err.interest ? false : true
            }
        },
        {
            label: "Settings",
            component: Settings,
            validate: () => {

                return true

                // Did not implement any validation for Settings tab yet but still returning true for now because we want to allow navigation
            }
        },
    ];

    const handleTabClick = (index) => {

        const isValid = tabs[activeTab].validate();

        if (isValid) {
            setActiveTab(index)
        }
    };

    const handleNextClick = () => {

        const isValid = tabs[activeTab].validate();

        if (isValid) {
            setActiveTab(prev => prev + 1)
        }

    }

    const handlePreviousClick = () => {

        const isValid = tabs[activeTab].validate();

        if (isValid) {
            setActiveTab(prev => prev - 1)
        }
    }

    const handleSubmit = () => {
        console.log(formData);
    };

    const ActiveTabComponent = tabs[activeTab]?.component;

    console.log(errors)

    return (
        <div>
            <div className="tab-container">
                {tabs?.map((tab, index) => (
                    <div key={index} className="tab-heading" onClick={() => handleTabClick(index)}>{tab.label}</div>
                ))}
            </div>

            <div className="tab-body">
                <ActiveTabComponent data={formData} setFormData={setFormData} errors={errors} />
            </div>

            <div>
                {
                    activeTab > 0 && (
                        <button
                            onClick={handlePreviousClick}
                        >
                            Previous
                        </button>
                    )
                }
                {
                    activeTab < tabs.length - 1 && (
                        <button
                            onClick={handleNextClick}
                        >
                            Next
                        </button>
                    )
                }
            </div>

            {
                activeTab === tabs.length - 1 && (
                    <div>
                        <button onClick={handleSubmit}>Submit</button>
                    </div>
                )
            }
        </div>
    )
}

export default TabForm