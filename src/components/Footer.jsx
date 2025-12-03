import React from 'react'
import { FaEnvelope, FaFacebook, FaInstagram } from 'react-icons/fa'
import { FaTwitter } from 'react-icons/fa6'

const Footer = () => {

    const secfooter = [
        {
            title:'Quick links',
            links:['Home' ,'shop' , 'New Arrival', 'Best Sellers','Gift Sets']
        },
        {
             title:'Coustomer Services',
             links:['Contact Us' , 'FAQ' , 'Shipping Policy' ,'Returns & Exchange' , 'Privacy Policy']
        }
    ]


  return (
    <footer id='footer' className='bg-gray-950 text-gray-200 pt-12 pb-6'>
        <div className='container mx-auto px-4'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6'>
                <div>
                    <h3 className='text-xl text-white font-bold mb-4'>Scent Haven</h3>
                    <p className='mb-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <div className='flex space-x-3'>
                        <a href='#' className=' text-gray-500 hover:text-white transition'><FaFacebook className='w-5 h-5' /></a>
                         <a href='#' className='text-gray-500 hover:text-white transition'><FaTwitter className='w-5 h-5' /></a>
                          <a href='#' className='text-gray-500 hover:text-white transition'><FaInstagram className='w-5 h-5'/></a>
                    </div>
                </div>
                {
                    secfooter.map(({title,links}, i)=>(
                        <div key={i}>
                            <h3 className='text-xl text-white font-bold mb-4'>{title}</h3>
                            <ul className='text-gray-500 space-y-2'>
                                {
                                    links.map((link,j)=>(
                                         <li key={j}>
                                    <a href='#' className='hover:text-white transition' >{link} </a>
                                </li>
                                    ))
                                }
                            </ul>
                        </div>
                    ))
                }
                <div>
                <h3 className='text-xl text-white font-bold mb-4'>
                    Newlettwer
                </h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <form className='flex'>
                    <input type='email' placeholder='Your email addres' className='px-4 py-2 w-full rounded-l text-gray-300 focus:outline-none'
                    required/>
                    <button type='submit' className='bg-pink-800 hover:bg-pink-900 text-white px-4 py-2 rounded-r transition'>Suscribe</button>
                </form>
                <div className='flex items-center mt-4'>
                    <FaEnvelope className='w-5 h-5 mr-2'/>
                    <span>support@scenthaven.com</span>
                </div>
            </div>
            </div>
            <div className='border-t border-gray-800 pt-6 items-center'>
                <p>&copy; 2025 Scent Haven. All rights reserved.</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer