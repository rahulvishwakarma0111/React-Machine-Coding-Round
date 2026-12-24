import React, { useState } from 'react'

const ChipsInput = () => {

    const [inputText, setInputText] = useState("");
    const [chips, setChips] = useState([]);

    const handleInputChange = (e) => {

        setInputText(e.target.value);
    }

    const handleKeyDown = (e) => {

        if (e.key === 'Enter' && inputText.trim() !== "") {

            setChips(prev => { return [...prev, inputText] })
            setInputText("");
        }
    }

    // inputText !== "" = Prevent adding empty chips
    // // inputText.trim() !== "" = Prevent adding chips with only spaces

    const handleRemoveChip = (index) => {

        const copyChips = [...chips];
        copyChips.splice(index, 1);
        setChips(copyChips);
    }

    // Whenever we call Splice method in an array and we give it an index then this array will gets modified and the value from this index will gets removed. Always remember it will modifiy the original array, It will mutate the array 

    // The good way to do this is create a copy array from original array 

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
                                    onClick={() => handleRemoveChip(index)}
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
