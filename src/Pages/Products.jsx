import React, { useEffect, useState } from 'react'
import cloth from '../assets/cloth.jpeg'
import Navbar from '../Layouts/Navbar';
import { Link } from 'react-router-dom';
import { getDatabase, ref, onValue } from "firebase/database";
import { useSelector } from 'react-redux';



function Products() {

  const db = getDatabase();
  let [arr, setArr] = useState([])


  let arr2 = useSelector(state=> state.name.value)

  

  return (
    <>


      <Navbar />



      {
        arr2.map((item, index) => {
          return <div key={index} className="w-9/10 overflow-hidden rounded-[18px] border border-[#eee] bg-white font-[Arial] text-[#202124] shadow-[0_8px_30px_rgba(0,0,0,0.07)] my-10 mx-auto py-7">


            <div className="mx-auto relative w-50 lg:w-60 xl:w-70 2xl:w-80 h-60.5 lg:h-70.5 xl:h-80.5 2xl:h-90.5 bg-[#f7f7f7] p-3">
              <img
                src={item.Image}
                alt="Product 507"
                className="h-full w-full rounded-xl object-top object-cover"
              />
            </div>


            <div className="pt-4 px-4">

              <div className="block w-14 mx-auto rounded-sm bg-[#fefefe] px-2 py-0.5 text-center text-lg font-semibold text-[#222] shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                {item.Code}
              </div>

              <div>


                <h2 className="my-3 text-xl font-semibold">
                  Product Details
                </h2>
              </div>


              <div className="flex flex-col">

                <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                  <span className="text-[13px] text-[#777] font-[inter]">Color</span>
                  <span className="text-right text-[13px] font-semibold font-[inter]">
                    {`${item.Colors}`}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                  <span className="text-[13px] text-[#777] font-[inter]">Pant</span>
                  <span className="text-right text-[13px] font-semibold font-[inter]">
                    {item.Pant}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                  <span className="text-[13px] text-[#777] font-[inter]">Orna</span>
                  <span className="text-right text-[13px] font-semibold font-[inter]">
                    {item.Orna}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                  <span className="text-[13px] text-[#777] font-[inter]">
                    Collected From
                  </span>
                  <span className="text-right text-[13px] font-semibold font-[inter]">
                    {item.Collect}
                  </span>
                </div>

              </div>


              <div className="mt-3 flex items-center justify-between rounded-sm bg-[#f7f9fc] px-3 py-1">
                <span className="text-[13px] text-[#777] font-[inter]">
                  Price
                </span>

                <span className="text-[22px] text-[#222] font-semibold font-[inter]">
                  {`৳${item.Price}`}
                </span>
              </div>


              <div className="mt-3 flex gap-3 justify-center">


                <button className='h-9.5 px-10 align-middle text-base bg-[#b6b6fa79] font-semibold text-blue-500 font-[inter] rounded-md '>Edit</button>
                <button className='h-9.5 px-10 align-middle text-base bg-[#fff0f0] text-[#e53935] font-semibold font-[inter] rounded-md '>Delete</button>




              </div>

            </div>
          </div>
        })
      }














      <Link to={"/inputfield"}> <button className='fixed bottom-5 right-2 py-1 px-3 rounded-md text-white bg-blue-400 text-base'>Add New Collection</button></Link>











    </>
  )
}

export default Products
