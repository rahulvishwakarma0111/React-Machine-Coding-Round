import React from 'react'
import { FaChevronDown, FaChevronUp } from "react-icons/fa";



const Accordian = ({ items }) => {

    const [openIndex, setOpenIndex] = React.useState(null)

    const HandleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index)

        // Toggle the accordion item: if it's already open, close it; otherwise, open it.
    }

    return (
        <div className="accordion">
            {
                items.length === 0 ? (
                    <p>No items available</p>
                ) : (
                    items.map((item, index) => {
                        return (
                            <div key={index} className="accordion-item">
                                <button
                                    className="accordion-title"
                                    onClick={() => { HandleToggle(index) }}
                                >
                                    {item.title}
                                    {openIndex === index ? <FaChevronUp className="accordion-icon" /> : <FaChevronDown className="accordion-icon" />}
                                </button>

                                {
                                    openIndex === index && (
                                        <div className="accordion-content">
                                            <p>{item.content}</p>
                                        </div>
                                    )
                                }
                            </div>
                        )
                    })
                )
            }
        </div>
    )
}

const AccordianParent = () => {

    const items = [
        {
            title: "JavaScript Basics",
            content: "Learn variables, data types, and basic syntax in JavaScript."
        },
        {
            title: "React Basics",
            content: "Learn about components, state, and props in React."
        },
        {
            title: "Node Basics",
            content: "Learn about setting up a Node.js server and handling requests."
        },
        {
            title: "Full Stack Basics",
            content: "Learn about building full stack applications using JavaScript, React, and Node.js."
        }
    ];

    return <Accordian items={items} />
}

export default AccordianParent
