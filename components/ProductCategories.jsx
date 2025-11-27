import React from 'react'
import productCategoryData from "@/data/product-category-data"

const ProductCategories = () => {
    return (
        <div className='max-w-6xl mx-auto h-screen py-15 md:py-25 px-5 md:px-10'>
            <h2 className='text-3xl md:text-5xl mb-10 font-bold text-black/85 text-center'>Product<span className='text-orange-500'> Categories</span></h2>
            <div className=' grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 rounded-lg'>
                {
                    productCategoryData.map((product, i) =>

                        <div
                            key={i}
                            style={{
                                backgroundImage: `url(${product.url})`,
                                backgroundRepeat: "no-repeat",
                                backgroundSize: "cover",
                            }}
                            className="relative bg-center w-full h-80 rounded-xl overflow-hidden group flex flex-col items-center justify-center"
                         >

                            <div className='bg-black/25 p-2 font-semibold text-white w-full text-center'>{product.name}</div>
                            {/* Black overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>

                            {/* Button */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                                <button className="px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold shadow-lg hover:bg-orange-700 transition">
                                    View More
                                </button>
                            </div>
                        </div>

                    )
                }
            </div>



        </div>
    )
}

export default ProductCategories