import React from "react"

const Settings = ({ data, setFormData }) => {

    const { theme } = data;

    const handleDataChange = (theme) => {

        setFormData({
            ...data,
            theme: theme
        })
    }
    return (
        <div>
            <div>
                <label>
                    <input
                        type="radio"
                        name="mode"
                        checked={theme === 'dark'}
                        onChange={() => handleDataChange('dark')}
                    />
                    Dark Mode
                </label>
            </div>
            <div>
                <label>
                    <input
                        type='radio'
                        name='mode'
                        checked={theme === 'light'}
                        onChange={() => handleDataChange('light')}
                    />
                    Light Mode
                </label>
            </div>
        </div>
    )
}

export default Settings