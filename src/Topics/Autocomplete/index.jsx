import React, { useEffect, useState } from 'react';

const Autocomplete = () => {

    const [data, setData] = useState([]);
    const [query, setQuery] = useState('');
    const [showResults, setShowResults] = useState(false);

    const [cache, setCache] = useState({});

    const fetchData = async () => {

        if (cache[query]) {
            console.log('Using cached data', cache[query] );
            setData(cache[query]);
            return;
        }

        const data = await fetch(`https://dummyjson.com/recipes/search?q=${query}`);

        const dataJson = await data.json();
        console.log(dataJson?.recipes);
        setData(dataJson?.recipes);
        setCache( prev => ({...prev, [query]: dataJson?.recipes}))

    }

    useEffect(() => {

        // Debounce the fetchData call to avoid excessive API requests
        
        const timer = setTimeout(() => {
            fetchData();
        }, 300)

        // Clear the previous timer when the component unmounts or query changes

        return () => clearTimeout(timer);

    }, [query]);


    return (
        <div className="autocomplete-component">
            Autocomplete Component

            <div>
                <input
                    type="text"
                    placeholder="Type to search..." className="autocomplete-input"
                    value={query}
                    onChange={(e) => { setQuery(e.target.value) }}
                    onFocus={() => setShowResults(true)}
                    onBlur={() => setShowResults(false)}
                />
            </div>
            {
                showResults && (

                    <div className="autocomplete-container">
                        {
                            data?.map((item, index) => {

                                return (
                                    <span
                                        key={index}
                                        className="autocomplete-item"
                                    >
                                        {item?.name}
                                    </span>
                                )
                            })
                        }
                    </div>
                )
            }
        </div>
    );
};

export default Autocomplete;