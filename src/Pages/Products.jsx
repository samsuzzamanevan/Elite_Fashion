import React from 'react'
import cloth from '../assets/cloth.jpeg'

function Products() {
  return (
    <>



{/* 

      <div className="exact-card">
        <img
          className="exact-image"
          src={cloth}
          alt="Product 507"
        />

        <div className="exact-content">
          <h2>Code no : 507</h2>

          <h3>Product detail</h3>

          <div className="exact-details">
            <p>{`1) 4 colors`}</p>
            <p>{`2)solid pant`}</p>
            <p>{`3)printed orna`}</p>
            <p>{`4) price:820`}</p>
            <p>{`5) collected from Gazi`}</p>
          </div>

          <div className="exact-actions">
            <button>Edit</button>
            <button>Delete</button>
          </div>
        </div>
      </div> */}






  
    <div className="w-[320px] overflow-hidden rounded-[18px] border border-[#eee] bg-white font-[Arial] text-[#202124] shadow-[0_8px_30px_rgba(0,0,0,0.07)] mx-auto">

      {/* Image */}
      <div className="relative h-62.5 bg-[#f7f7f7] p-3">
        <img
          src={cloth}
          alt="Product 507"
          className="h-full w-full rounded-xl object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-5">

        <span className="ml-auto mt-3.75 block w-12.5 rounded-lg bg-[#fefefe] px-3.25 py-1.75 text-center text-lg font-semibold text-[#222] shadow-[0_0_15px_rgba(0,0,0,0.2)]">
          507
        </span>

        <div>
          <span className="text-[11px] font-bold tracking-[1.5px] text-[#888]">
            PRODUCT
          </span>

          <h2 className="my-5 text-xl font-semibold">
            Product Details
          </h2>
        </div>

        {/* Product Information */}
        <div className="flex flex-col">

          <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-3">
            <span className="text-[13px] text-[#777]">Color</span>
            <strong className="text-right text-[13px] font-semibold">
              4 Colors
            </strong>
          </div>

          <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-3">
            <span className="text-[13px] text-[#777]">Pant</span>
            <strong className="text-right text-[13px] font-semibold">
              Solid Pant
            </strong>
          </div>

          <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-3">
            <span className="text-[13px] text-[#777]">Orna</span>
            <strong className="text-right text-[13px] font-semibold">
              Printed Orna
            </strong>
          </div>

          <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-3">
            <span className="text-[13px] text-[#777]">
              Collected From
            </span>
            <strong className="text-right text-[13px] font-semibold">
              Gazi
            </strong>
          </div>

        </div>

        {/* Price */}
        <div className="mt-4.5 flex items-center justify-between rounded-[10px] bg-[#f7f9fc] p-3.75">
          <span className="text-[13px] text-[#777]">
            Price
          </span>

          <strong className="text-[22px] text-[#222]">
            ৳820
          </strong>
        </div>

        {/* Actions */}
        <div className="mt-5 flex gap-3">

          <button
       
            className="flex-1 cursor-pointer rounded-[9px] border-0 bg-blue-600 p-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Edit
          </button>

          <button
        
            className="flex-1 cursor-pointer rounded-[9px] border-0 bg-[#fff0f0] p-3 text-sm font-semibold text-[#e53935] transition-colors hover:bg-[#ffe0e0]"
          >
            Delete
          </button>

        </div>

      </div>
    </div>
 










    </>
  )
}

export default Products
