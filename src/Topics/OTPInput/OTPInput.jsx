import React, { useRef, useState } from 'react'
import { useEffect } from 'react';

const OTP_DIGITS_COUNT = 5;

const OTPInput = () => {

    const [otpInputArr, setOTPInputArr] = useState(

        new Array(OTP_DIGITS_COUNT).fill("")
    );

    const refArr = useRef([]);

    const handleOnChange = (value, index) => {

        if (isNaN(value)) {
            return;
        }

        const newValue = value.trim();

        // We also need to trim value because we didn't want spaces in input

        const newArr = [...otpInputArr];
        newArr[index] = newValue;
        // newArr[index] = value.slice(-1);
        setOTPInputArr(newArr);

        newValue && refArr.current[index + 1]?.focus();

        // when value is present in current input box then only i have to focus on the next input box
    }

    const handleOnKeyDown = (e, index) => {
        console.log("event",e);

        if (!e.target.value && e.key === "Backspace") {
            refArr.current[index - 1]?.focus();

            // Currently what happening is i am focusing on the previous input box and then the backspace is actually happening. I don't have to do this. I only have to change this focus if my input is clear (If my current input box is contain something then i don't want to move to previous input, i want to delete present one. I only want to previous one if the current input box is empty) 

            // Instead of e.key === "Backspace" we use !e.target.value && e.key === "Backspace"

            // If the current value is present and my key backspace then only execute if statement.
        }
    }

    useEffect(() => {

        refArr.current[0]?.focus();

        // When component gets mounts 1st input box gets focused
    }, [])

    console.log("otpInputArr",otpInputArr);

    return (
        <div>
            <p className='heading-otp'>Validate OTP</p>

            <div className='otp-container'>
                {
                    otpInputArr.map((input, index) => {


                        return (
                            <input
                                className='otp-input'
                                type='text'
                                key={index}
                                maxLength={1}
                                value={otpInputArr[index]}
                                ref={(input) => (refArr.current[index] = input)}
                                onChange={(e) => handleOnChange(e.target.value, index)}
                                onKeyDown={(e) => { handleOnKeyDown(e, index) }}

                            />
                        )
                    })
                }
            </div>
        </div>
    )
}

export default OTPInput
