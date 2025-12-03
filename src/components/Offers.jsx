import React from 'react'
import { FiClock, FiGift, FiPercent } from 'react-icons/fi'

const Offers = () => {

    const currentOffers = [
        {
            id:1,
            title:"Hot Summer Sale",
            discount:"30%",
            descrition:"Up to 30% off our summer perfume collection" ,
            endDate:" Ends on 31/08/2026 ",
            code:"SUMMER30",
            bgColor:"bg-amber-200",
            textColor:"text-amber-700"
        },
              {
            id:2,
            title:"Free Perfume Offer ",
            discount:"Gift",
            descrition:"Get a free perfume when you buy tow products" ,
            endDate:" Ends on 15/09/2026 ",
            code:"FREEPERFUME",
            bgColor:"bg-purple-200",
            textColor:"text-purple-700"
        },
              {
            id:3,
            title:"New Launch Discount",
            discount:"20%",
            descrition:"20% off on our newly launched perfume" ,
            endDate:" Ends on 30/07/2026 ",
            code:"NEW20",
            bgColor:"bg-pink-200",
            textColor:"text-pink-700"
        },
        
    ]

  return (
    <section id="offers" className='container scroll-mt-20 mx-auto py-12 px-4'>
        
        <h2 className='text-3xl font-bold text-center font-serif text-pink-900 mb-3'>Special Offers</h2>
        <p className='text-lg text-gray-600 mb-12 text-center'>Take advantage of these limited-time offers</p>
        
        <div  className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            
               { currentOffers.map((offer)=>(
                    <div key={offer.id} className={`${offer.bgColor} rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105`}>
                       
                        <div className='p-6'>
                            <div className='flex justify-between items-start mb-4'>
                                <h3 className={`${offer.textColor} text-xl font-semibold`}>
                                    {offer.title}
                                </h3>
                                {offer.discount.includes('%') ?
                                (
                                    <span className='bg-white rounded-full shadow-md p-3'>
                                        <FiPercent className={`${offer.textColor} text-2xl`}/>
                                    </span>
                                ) : (
                                      <span className='bg-white rounded-full shadow-md p-3'>
                                        <FiGift className={`${offer.textColor} text-2xl`}/>
                                    </span>
                                )
                                }
                            </div>

                            <p className='text-gray-700 mb-6'>{offer.descrition}</p>
                            <div className='flex items-center text-gray-600 mb-6'>
                                <FiClock className='mr-1'/>
                                <span>{offer.endDate}</span>
                            </div>

                            <div className='bg-white rounded-lg mb-3 p-2'>
                                <p className='text-gray-600 mb-2'>Use Code</p>
                                <p className='font-bold text-lg'>{offer.code}</p>

                            </div>

                            <button className={`${offer.textColor} py-3 w-full font-semibold border rounded-lg ${offer.textColor.replace('text','border')} hover:bg-white `} >Claim Offer</button>

                        </div>

                    </div>
                ))
          }
         

        </div>

    </section>
  )
}

export default Offers