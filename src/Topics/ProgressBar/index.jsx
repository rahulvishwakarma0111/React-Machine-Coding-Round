import React, { useEffect, useState } from 'react'


const ProgressBar = ({ progress }) => {

    const [animatedProgress, setAnimatedProgress] = useState(0);

    // When the component mounts, animated progress will be zero and after 100 milliseconds it will be updated to the actual progress

    useEffect(() => {

        setTimeout(() => {
            setAnimatedProgress(progress);
        }, 100);
    }, [progress]);

    return (
        <div className="outer">
            <div
                className="inner"
                style={{
                    // width: `${progress}%`,
                    // transform: `translateX(${progress - 100}%)`,
                    // color: progress < 5 ? "black" : "white"
                    transform: `translateX(${animatedProgress - 100}%)`,
                    color: animatedProgress < 5 ? "black" : "white"
                }}
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                {progress}%
            </div>
        </div>
    )
}

const ProgressBarContainer = () => {

    const progress = [4, 5, 30, 50, 70, 90, 100];

    return (
        <div>
            <p className="progress-bar-title">Progress Bar</p>

            {/* {progress.map((p, index) => {
                return <ProgressBar key={index} progress={p} />
            })} */}

            {
                progress?.map((p, index) => {
                    return <ProgressBar key={index} progress={p} />
                })
            }
        </div>
    )
}

export default ProgressBarContainer
