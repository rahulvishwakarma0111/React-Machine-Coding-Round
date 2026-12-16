import React from "react"

const Interests = ({ data, setFormData, errors }) => {

    const { interest } = data;

    const handleDataChange = (e) => {

        setFormData((prevState) => ({
            ...prevState,
            interest: e.target.checked
                ? [...prevState.interest, e.target.name]
                : prevState.interest.filter(item => item !== e.target.name)
        }))

        // Explaination: If the checkbox is checked, add the interest to the array.
        // Otherwise, remove it from the array.
    }
    return (
        <div>
            <div>
                <label>
                    <input
                        type="checkbox"
                        name="coding"
                        checked={interest.includes('coding')}
                        onChange={handleDataChange}
                    />
                    Coding
                </label>
                <label>
                    <input
                        type="checkbox"
                        name="music"
                        checked={interest.includes('music')}
                        onChange={handleDataChange}
                    />
                    Music
                </label>
                <label>
                    <input
                        type="checkbox"
                        name="sports"
                        checked={interest.includes('sports')}
                        onChange={handleDataChange}
                    />
                    Sports
                </label>
                {errors.interest && <span className="error">{errors.interest}</span>}
            </div>
        </div>
    )
}

export default Interests