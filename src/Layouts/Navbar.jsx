import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaSearch } from "react-icons/fa";
import { FaBars } from "react-icons/fa6";
import logo from '../assets/logo.jpeg'
import { RxCross1 } from "react-icons/rx";

function Navbar() {
    let [nav, setNav] = useState(false)

    return (
        <>
            <div className=' flex items-center justify-between px-3 py-2 bg-[#076affc7]'>
                <div className='flex gap-x-2 items-center'>
                    <Link to={"/"}> <div className='w-10 h-10'>
                        <img src={logo} className='rounded-md w-full h-full' alt="" />
                    </div></Link>

                    <div>
                        <h1 className=' font-[inter] text-3xl font-semibold text-[#fbfbfb]'>Elite_Fashion</h1>
                        <p className='font-[inter] text-base text-[#484040]'>Elegance in Every Style. </p>
                    </div>

                </div>
                <div className='flex items-center gap-x-3'>
                    <Link to={"/search"}><FaSearch className='text-xl text-[#fdfdfefa]' /></Link>
                    
                    {
                        nav
                            ?
                            <RxCross1 className='text-xl font-bold text-[#f6f7fafa]' onClick={() => setNav(!nav)} />
                            :
                            <FaBars className='text-xl font-bold text-[#f6f7fafa]' onClick={() => setNav(!nav)} />
                    }

                </div>

            </div>

            <div className={`${nav ? "max-h-75 opacity-100" : 'max-h-0 opacity-0'} z-10 absolute w-full overflow-hidden  transition-all duration-500 ease-in-out`}>
                <ul className='font-[inter] text-base font-medium text-blue-500 bg-blue-100 flex flex-col gap-y-2.5 items-center py-6.5'>
                    <Link to={"/"}><li className='bg-blue-300 inline-block w-50 text-center py-1.5 rounded-md cursor-pointer'>Home</li></Link>
                   <Link to={"/allcollection"}><li className='bg-blue-300 inline-block w-50 text-center py-1.5 rounded-md cursor-pointer'>All Collection</li></Link>
                   <Link to={"/search"}><li className='bg-blue-300 inline-block w-50 text-center py-1.5 rounded-md cursor-pointer'>Search by Code</li></Link>
                    
                    <Link to={"/inputfield"}><li className='bg-blue-300 inline-block w-50 text-center py-1.5 rounded-md cursor-pointer'>Add New Collection</li></Link>
                    <li className='bg-blue-300 inline-block w-50 text-center py-1.5 rounded-md cursor-pointer'>Settings</li>
                </ul>
            </div>
        </>
    )
}

export default Navbar
