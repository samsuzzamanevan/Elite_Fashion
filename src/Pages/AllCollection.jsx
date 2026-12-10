import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Navbar from '../Layouts/Navbar'
import { RxCross1 } from "react-icons/rx";


function AllCollection() {

    let arr = useSelector(state => state.name.value)
    console.log(arr)
    let [vis, setVis] = useState(false)
    let [index, setIndex] = useState('')

    let vCard = (index) => {
        setIndex(index)
        setVis(true)
    }



    return (
        <>
            <Navbar />

            <div className={`relative`}>
                <div className='flex flex-col gap-y-5 py-10'>
                    {
                        arr.map((item, index) => {
                            return <div className='font-[inter] flex flex-wrap items-center gap-x-3 shadow-[0_0_15px_rgba(0,0,0,0.2)] py-3 justify-center w-[95%] mx-auto rounded-md' key={index} onClick={() => vCard(index)}>
                                <h1 className='text-[20px] font-semibold'>{item.Code},</h1>
                                <span className='text-base'>{`${item.Colors} Colors,`}</span>
                                <span className='text-base'>{`${item.Pant} Pant,`}</span>
                                <span className='text-base'>{`${item.Orna} Orna,`}</span>
                                <span className='text-base'> {`from ${item.Collect},`}</span>
                                <span className='text-base'>{`৳${item.Price}`}</span>
                            </div>
                        })
                    }
                </div>


                {
                    vis
                        ?
                        <div className='absolute w-full top-0 right-0'>
                            
                            <div className='bg-blue-950 inline-block p-2 rounded-full absolute top-0 right-3' onClick={()=> setVis(false)}>
                                <RxCross1 className='text-white'/>
                            </div>
                            <div className="w-9/10 overflow-hidden rounded-[18px] border border-[#eee] bg-white font-[Arial] text-[#202124] shadow-[0_8px_30px_rgba(0,0,0,0.07)] my-6 mx-auto py-7">


                                <div className="mx-auto relative w-50 lg:w-60 xl:w-70 2xl:w-80 h-60.5 lg:h-70.5 xl:h-80.5 2xl:h-90.5 bg-[#f7f7f7] p-3">
                                    <img
                                        src={arr[index].Image}
                                        alt="Product 507"
                                        className="h-full w-full rounded-xl object-top object-cover"
                                    />
                                </div>


                                <div className="pt-4 px-4">

                                    <span className="mx-auto block w-12.5 rounded-sm bg-[#fefefe] px-2 py-0.5 text-center text-lg font-semibold text-[#222] shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                                        {arr[index].Code}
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
                                                {arr[index].Colors}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                            <span className="text-[13px] text-[#777]">Pant</span>
                                            <span className="text-right text-[13px] font-semibold">
                                                {arr[index].Pant}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                            <span className="text-[13px] text-[#777]">Orna</span>
                                            <span className="text-right text-[13px] font-semibold">
                                                {arr[index].Orna}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                            <span className="text-[13px] text-[#777]">
                                                Collected From
                                            </span>
                                            <span className="text-right text-[13px] font-semibold">
                                                {arr[index].Collect}
                                            </span>
                                        </div>

                                    </div>


                                    <div className="mt-3 flex items-center justify-between rounded-sm bg-[#f7f9fc] px-3 py-1">
                                        <span className="text-[13px] text-[#777]">
                                            Price
                                        </span>

                                        <span className="text-[22px] text-[#222] font-semibold">
                                            {`৳${arr[index].Price}`}
                                        </span>
                                    </div>


                                    <div className="mt-3 flex gap-3 justify-center">


                                        <button className='h-9.5 px-10 align-middle text-base bg-[#b6b6fa79] font-semibold text-blue-500 font-[inter] rounded-md '>Edit</button>
                                        <button className='h-9.5 px-10 align-middle text-base bg-[#fff0f0] text-[#e53935] font-semibold font-[inter] rounded-md '>Delete</button>




                                    </div>

                                </div>
                            </div>
                        </div>
                        : ''
                }
            </div>




        </>
    )
}

export default AllCollection
