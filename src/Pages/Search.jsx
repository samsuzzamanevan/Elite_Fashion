import React, { useState } from 'react'
import Navbar from '../Layouts/Navbar';
import { FaSearch } from "react-icons/fa";
import { useSelector } from 'react-redux';



function Search() {

    let [searchInp, setSearchInp] = useState('')
    let [result,setResult] = useState([])
    let arr = useSelector(state=> state.name.value)
    

    let searchPro = ()=>{
        setResult(arr.filter(item=> item.Code === searchInp))
    }

    return (
        <>
            <Navbar />
            <div className='px-3 my-5'>
                <label htmlFor="search" className='font-normal!'>Search here by Code Number :</label>
                <div className='w-full relative border-t border-b border-l border-[#b5b3b3] rounded-l-md rounded-b-md rounded-t-md'>
                    <input type="search" className='outline-none w-[85.5%]! border-0! ' placeholder='Search by Code' name="" id="search" onChange={(e) => setSearchInp(e.target.value)} value={searchInp} />
                    <div className=' bg-[#3045738b] inline-block p-[9.2px] px-[9.5px] rounded-tr-md rounded-br-md absolute top-0 right-0' onClick={searchPro}>
                        <FaSearch className='text-2xl text-[#fffdfdce]' />
                    </div>
                </div>

            </div>

        {
            result.length > 0
            ?result.map((item,index)=>{
             return   <div className="w-9/10 overflow-hidden rounded-[18px] border border-[#eee] bg-white font-[Arial] text-[#202124] shadow-[0_8px_30px_rgba(0,0,0,0.07)] my-10 mx-auto py-7">


                <div className="mx-auto relative w-50 lg:w-60 xl:w-70 2xl:w-80 h-60.5 lg:h-70.5 xl:h-80.5 2xl:h-90.5 bg-[#f7f7f7] p-3">
                    <img
                        src={item.Image}
                        alt="Product 507"
                        className="h-full w-full rounded-xl object-top object-cover"
                    />
                </div>


                <div className="pt-4 px-4">

                    <span className="mx-auto block w-12.5 rounded-sm bg-[#fefefe] px-2 py-0.5 text-center text-lg font-semibold text-[#222] shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                        {item.Code}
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
                                {item.Colors}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                            <span className="text-[13px] text-[#777]">Pant</span>
                            <span className="text-right text-[13px] font-semibold">
                                {item.Pant}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                            <span className="text-[13px] text-[#777]">Orna</span>
                            <span className="text-right text-[13px] font-semibold">
                                {item.Orna}
                            </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                            <span className="text-[13px] text-[#777]">
                                Collected From
                            </span>
                            <span className="text-right text-[13px] font-semibold">
                                {item.Collect}
                            </span>
                        </div>

                    </div>


                    <div className="mt-3 flex items-center justify-between rounded-sm bg-[#f7f9fc] px-3 py-1">
                        <span className="text-[13px] text-[#777]">
                            Price
                        </span>

                        <span className="text-[22px] text-[#222] font-semibold">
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
            :
            <p className='text-2xl font-bold text-center my-50'>No Item Found</p>
        }

            
        </>
    )
}

export default Search
