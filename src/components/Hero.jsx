import React from 'react'
import hero from "../assets/hero.jpg"



const Hero = () => {
  return (
    <section className='bg-amber-50 scroll-mt-20 py-15' id='home'>
      
            <div className='max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10 px-4 sm:px-6 lg:px-8 '>
                <div data-aos='fade-up' data-aos-delay='500' className='text-center px-6 lg:text-left max-w-xl'>
                    <h1 className='text-3xl sm:text-4xl font-bold font-serif leading-hight mb-4 text-pink-800 '>Discover The Best Deals on Top Products</h1>
                    <p className='text-gray-700 text-base sm:text-lg mb-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum id quae eos, maxime recusandae reprehenderit atque quod blanditiis similique expedita ad cum fuga, veniam iusto. Rem impedit voluptatum nostrum distinctio.</p>
                    <div className='flex justify-center lg:justify-start gap-4'>
                       <a href='/products' className=' px-6 py-3 text-white font-semibold bg-pink-900 text-sm text-center rounded-lg shadow hover:bg-pink-600 transition'> Shop Now</a>
                       <a href='/offers' className='px-6 py-3 text-pink-600 font-semibold text-sm text-center rounded-lg shadow border border-pink-500 hover:bg-pink-200  transition'>View Offers</a>
                    </div>
                </div>

                <div data-aos='fade-up' data-aos-delay='500'  className='w-full lg:w-1/2 flex justify-center'>
                <img src={hero} alt='hero' className='w-3/4 lg:w-full max-w-md mx-auto rounded-xl shadow-lg'/>
                </div>
            </div>
       

    </section>
  )
}

export default Hero