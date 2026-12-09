import React from 'react'
import cloth from '../assets/cloth.jpeg'
import { Link } from 'react-router-dom'
import { FaSearch } from "react-icons/fa";
import { FaBars } from "react-icons/fa6";
import logo from '../assets/logo.jpeg'


function Products() {
  return (
    <>


      <div className='flex items-center justify-between px-3 py-6 bg-[#076affc7]'>
        <div className='flex gap-x-2 items-center'>
          <div className='w-10 h-10'>
            <img src={logo} className='rounded-md w-full h-full' alt="" />
          </div>
          <div>
              <h1 className=' font-[inter] text-3xl font-semibold text-[#fbfbfb]'>Elite_Fasion</h1>
          <p className='font-[inter] text-base text-[#484040]'>Elegance in Every Style. </p>
          </div>
        
        </div>
        <div className='flex items-center gap-x-3'>
          <FaSearch className='text-2xl text-[#fdfdfefa]' />
          <FaBars className='text-2xl font-bold text-[#f6f7fafa]' />
        </div>

      </div>




      {/* <div className="w-9/10 overflow-hidden rounded-[18px] border border-[#eee] bg-white font-[Arial] text-[#202124] shadow-[0_8px_30px_rgba(0,0,0,0.07)] mx-auto py-4">

      
      <div className="mx-auto relative w-50 lg:w-60 xl:w-70 2xl:w-80 h-60.5 lg:h-70.5 xl:h-80.5 2xl:h-90.5 bg-[#f7f7f7] p-3">
        <img
          src={cloth}
          alt="Product 507"
          className="h-full w-full rounded-xl object-top object-cover"
        />
      </div>

    
      <div className="pt-4 px-4">

        <span className="mx-auto block w-12.5 rounded-sm bg-[#fefefe] px-2 py-0.5 text-center text-lg font-semibold text-[#222] shadow-[0_0_15px_rgba(0,0,0,0.2)]">
          507
        </span>

        <div>
          

          <h2 className="my-3 text-xl font-semibold">
            Product Details
          </h2>
        </div>

    
        <div className="flex flex-col">

          <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
            <span className="text-[13px] text-[#777]">Color</span>
            <span className="text-right text-[13px] font-semibold">
              4 Colors
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
            <span className="text-[13px] text-[#777]">Pant</span>
            <span className="text-right text-[13px] font-semibold">
              Solid Pant
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
            <span className="text-[13px] text-[#777]">Orna</span>
            <span className="text-right text-[13px] font-semibold">
              Printed Orna
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
            <span className="text-[13px] text-[#777]">
              Collected From
            </span>
            <span className="text-right text-[13px] font-semibold">
              Gazi
            </span>
          </div>

        </div>

  
        <div className="mt-3 flex items-center justify-between rounded-sm bg-[#f7f9fc] px-3 py-1">
          <span className="text-[13px] text-[#777]">
            Price
          </span>

          <span className="text-[22px] text-[#222] font-semibold">
            ৳820
          </span>
        </div>

     
        <div className="mt-3 flex gap-3 justify-center">

          
            <button className='h-9.5 px-10 align-middle text-base bg-[#b6b6fa79] font-semibold text-blue-500 font-[inter] rounded-md '>Edit</button>
            <button className='h-9.5 px-10 align-middle text-base bg-[#fff0f0] text-[#e53935] font-semibold font-[inter] rounded-md '>Delete</button>
      

  

        </div>

      </div>
    </div> */}







      {/* <Link to={"/inputfield"}><button>back</button></Link> */}







    </>
  )
}

export default Products
