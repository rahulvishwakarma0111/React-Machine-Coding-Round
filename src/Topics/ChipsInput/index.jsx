import React, { useState } from 'react'

const ChipsInput = () => {

    const [inputText, setInputText] = useState("");
    const [chips, setChips] = useState([]);

    const handleInputChange = (e) => {

        setInputText(e.target.value);
    }

    const handleKeyDown = (e) => {

        if (e.key === 'Enter') {

            setChips(prev => { return [...prev, inputText] })
            setInputText("");
        }
    }

    const handleRemoveChip = (index) => {

        const newArr = chips.splice(index, 1);

        setChips(newArr);
    }

    console.log("input text", inputText);
    return (
        <div>
            <p className='chips-heading'>Chips Input</p>

            <div className='chips-container'>
                <input
                    type='text'
                    className='chips-input'
                    value={inputText}
                    onChange={(e) => { handleInputChange(e) }}
                    onKeyDown={(e) => { handleKeyDown(e) }}
                />
            </div>

            <div className='container'>
                {
                    chips?.map((chip, index) => {

                        return (
                            <span key={index} className='chip'>
                                {chip}

                                <button
                                className='remove-btn'
                                onClick={(index) => handleRemoveChip(index)}
                                >
                                    X
                                </button>
                            </span>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default ChipsInput
