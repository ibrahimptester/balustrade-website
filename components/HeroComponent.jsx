import React from 'react'
import Form from './Form'

const HeroComponent = () => {
  return (
    <div className='bg-[url(/stairs.jpg)] h-screen bg-center flex justify-between px-10 py-30 w-full flex-col md:flex-row'>
        
            {/* Texts */}
            <div className='flex flex-col space-y-7 w-full md:w-1/2'>
                <h1 className='text-white font-bold text-4xl'>Balustrades Sydney - Stair Balustrade & Metal Balustrade</h1>

                <div>
                    <h2 className='text-orange-500 text-3xl font-semibold'>1000+ Balustrades Installed</h2>
                    <h2 className='text-orange-500 text-3xl font-semibold'>20+ Years In Sydney</h2>
                </div>

                <div className='flex gap-4 items-center'>
                    <div>
                        <img src="/review.png" alt="review" className='w-15 h-15' />
                    </div>
                    <h3 className='text-white text-3xl'>Sydney's Top-Rated Balustrade Experts</h3>
                </div>

                <div className='flex gap-4'>
                    <img src="/Badge-1.png" alt="badge" className='size-20'/>
                    <img src="/Badge-2.png" alt="badge" className='size-20'/>
                    <img src="/Badge-3.jpg" alt="badge" className='size-20' />
                </div>

                <div className='flex gap-4'>
                    <button className='bg-orange-500 text-white rounded-lg px-6 py-3 font-bold hover:bg-orange-700 hover:cursor-pointer'>Get Express Quote</button>
                    <button className='bg-orange-500 text-white rounded-lg px-6 py-3  hover:bg-orange-700 hover:cursor-pointer font-bold'>+8801600000</button>
                </div>
            </div>

            {/* Form */}
            <div className='flex w-full md:w-1/2'>
            <Form/>
            </div>
       
    </div>
  )
}

export default HeroComponent