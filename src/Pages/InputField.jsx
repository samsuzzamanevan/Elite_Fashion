import React from 'react'
import cloth from '../assets/cloth.jpeg'

function InputField() {
  return (
    <div className=' lg:w-6/10 xl:w-5/10 2xl:w-4/10 bg-blue-100 flex flex-col gap-y-7 items-center mx-auto  py-12 px-2 rounded-2xl'>
      <h1 className='font-[inter] font-semibold text-[26px]'>Information Box</h1>
      <div className='w-full flex flex-col items-center'>
        <label className='w-40 h-40 rounded-md bg-red-200' htmlFor="image">
          <img src={cloth} className='w-full h-full object-cover rounded-md' alt="" />
        </label>
        <label htmlFor="image" className='w-45 text-center py-1 px-4 bg-blue-500 inline-block! rounded-md text-white'>Upload a image</label>
        <input type="file" id='image' className='hidden!'/>
      </div>
      <div className='w-full px-3'>
        <label htmlFor="code" className='ms-1!'>Code Number: </label>
        <input type="number" id='code' placeholder='Enter Code Number' />
      </div>
      <div className='w-full px-3'>
        <label htmlFor="colors" className='ms-1!'>Colors:</label>
        <input type="number" id='colors' placeholder='How many colors' />
      </div>
      <div className='w-full px-3'>
        <label htmlFor="pant" className='ms-1!'>Pant:</label>
        <input type="text" id='pant' placeholder='Enter Pant Type' />
      </div>
      <div className='w-full px-3'>
        <label htmlFor="orna" className='ms-1!'>Orna:</label>
        <input type="text" id='orna' placeholder='Enter Orna Type' />
      </div>
      <div className='w-full px-3'>
        <label htmlFor="price" className='ms-1!'>Price:</label>
        <input type="number" id='price' placeholder="Enter Cloth's Price" />
      </div>
      <div className='w-full px-3'>
        <label htmlFor="collect" className='ms-1!'>Collect:</label>
        <input type="text" id="collect" placeholder='Where is this collected from?' />
      </div>

      <button className='py-1.5 px-5 bg-blue-500 text-white font-[inter] rounded-sm cursor-pointer text-base'>Save</button>
    </div>
  )
}

export default InputField
