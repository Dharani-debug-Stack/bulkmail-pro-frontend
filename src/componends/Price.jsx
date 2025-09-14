import React from 'react'

const Price = () => {
  return (
    <div className=' text-center'>
      <h3 className='text-blue-500 mt-10 bg-blue-200 w-fit mx-auto rounded-xl py-2 px-5'>Powerful features</h3>
    <h2 className='font-bold text-5xl'>Everything you Need to  </h2>
    <h2 className='font-bold text-blue-500 text-5xl'>Suceed with Email</h2>
    <p className='m-10 text-gray-400'> From autamation to analytics, out platform provides all the tools you need to create,send and optimize your email campaigns</p>

    <div className='m-10 shadow-2xl p-4 w-fit mx-auto'>
       <h2 className='font-bold text-xl'>Ready to get started</h2> 
     <p className='text-gray-500'>Join thousands of business already using BulkMail Pro</p>
     <div className='flex gap-10 justify-center mt-3 md:p-5 rounded-xl'>
    <button className='bg-blue-600 text-white rounded-xl py-2 px-10 font-bold '>Start Free</button>
    <button className='bg-gray-400  text-white rounded-xl py-2 px-10 font-bold '>View Pricing</button>
    </div>
    </div>
    </div>
  )
}

export default Price
