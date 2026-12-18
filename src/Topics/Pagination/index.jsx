import React, { useState, useEffect } from 'react'


const ProductCard = ({ image, title, price }) => {

    return (

        <div className="product-card">
            <img src={image} alt={title} />
            <p>{title}</p>
            {/* <p>{description}</p> */}
            <p>{price}</p>
        </div>
    )
}


const PAGE_SIZE = 10;

const PaginationData = () => {

    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);

    const fetchData = async () => {

        const data = await fetch('https://dummyjson.com/products?limit=500');

        const json = await data.json();
        setProducts(json.products);
    }

    useEffect(() => {
        fetchData();
    }, []);


    const handlePageChange = (page) => {
        setCurrentPage(page);
    }

    const handleNextPage = () => {

        if (currentPage < noOfPages - 1) {
            setCurrentPage(currentPage + 1);
        }
    }

    const handlePreviousPage = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    }


    const totalProducts = products.length;
    const noOfPages = Math.ceil(totalProducts / PAGE_SIZE);
    const start = currentPage * PAGE_SIZE;
    const end = start + PAGE_SIZE;


    return (
        <div>
            {
                products.length === 0 ? (
                    <p>No products available</p>
                ) :
                    (
                        <>
                            <h1 className="product-count">Products: {products.length}</h1>

                            <div className="product-list">
                                {products?.slice(start, end)?.map((product, index) => {

                                    return (
                                        <>
                                            <ProductCard image={product.thumbnail} title={product.title} price={product.price} />
                                        </>)
                                })}
                            </div>

                            <div className="pagination-container">

                                <button
                                    onClick={handlePreviousPage}
                                    disabled={currentPage === 0}
                                >
                                    Previous
                                </button>

                                {[...Array(noOfPages).keys()].map((page, index) => (
                                    <span
                                        className='page-number'
                                        key={index}
                                        onClick={() => handlePageChange(index)}
                                        style={{ fontWeight: currentPage === index ? 'bold' : 'normal' }}
                                    >
                                        {index}
                                    </span>
                                ))}

                                <button
                                    onClick={handleNextPage}
                                    disabled= {currentPage === noOfPages - 1}
                                >
                                    Next
                                </button>
                            </div>
                        </>
                    )
            }
        </div>
    )
}

export default PaginationData
