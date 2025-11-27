import React from 'react'
import Form from './Form'

const HeroComponent = () => {
    return (
        <div className='bg-[url(/stairs.jpg)] h-full bg-cover  md:h-screen bg-center flex md:items-center'>
            <section className='flex justify-between px-10 py-30 mt- w-full flex-col gap-10 md:gap-0 md:flex-row mt-10 md:mt-0'>
                {/* Texts */}
                <div className='flex flex-col space-y-7 w-full md:w-1/2'>
                    <h1 className='text-black/85 md:text-white  font-bold text-2xl md:text-4xl'>Balustrades Sydney - Stair Balustrade & Metal Balustrade</h1>

                    <div>
                        <h2 className='text-orange-500 text-xl md:text-3xl font-semibold'>1000+ Balustrades Installed</h2>
                        <h2 className='text-orange-500 text-xl md:text-3xl font-semibold'>20+ Years In Sydney</h2>
                    </div>

                    <div className='flex gap-4 items-center'>
                        <div>
                            <img src="/review.png" alt="review" className='w-15 h-10 md:size-15' />
                        </div>
                        <h3 className='text-white text-xl md:text-3xl'>Sydney's Top-Rated Balustrade Experts</h3>
                    </div>

                    <div className='flex gap-4'>
                        <img src="/Badge-1.png" alt="badge" className='size-15 md:size-20' />
                        <img src="/Badge-2.png" alt="badge" className='size-15 md:size-20' />
                        <img src="/Badge-3.jpg" alt="badge" className='size-15 md:size-20' />
                    </div>

                    <div className='flex gap-4'>
                        <button className='bg-orange-500 text-white rounded-lg px-4 py-3 text-xs md:text-base md:px-6 md:py-3 font-bold hover:bg-orange-700 hover:cursor-pointer'>Get Express Quote</button>
                        <button className='bg-orange-500 text-white rounded-lg px-4 py-3 text-xs md:text-base md:px-6 md:py-3  hover:bg-orange-700 hover:cursor-pointer font-bold'>+8801600000</button>
                    </div>
                </div>

                {/* Form */}
                <div className='flex w-full md:w-1/2'>
                    <Form />
                </div>

            </section>

        </div>
    )
}

export default HeroComponent