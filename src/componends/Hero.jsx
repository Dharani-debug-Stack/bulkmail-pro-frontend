import React from 'react'
import { Link } from 'react-router'
const Hero = () => {
  return (
    <div className='bg-blue-500 text-white p-10 mx-auto text-center space-y-5'>
<div className='bg-blue-400 w-fit mx-auto rounded-xl p-2'>
        <h2 className='font-bold'>✅Trusted by 50,000+ business worldwide</h2>
   </div>  

   <h2 className='font-bold text-3xl'>Send Bulk Emails That Actually Convert</h2> 
   <h3>Create Stunning email campaigns,automate your marketing,and grow your business with our powerful email marketing platform.No coding required</h3>
   <div className='flex justify-center items-center gap-5'>
    <div>
      ✉️
      <h2 className='font-bold text-2xl'>99.9%</h2>
      <p>Delivery Rate</p>
    </div>
    <div>
      👤
      <h2 className='font-bold text-2xl'>10M+</h2>
      <p>Emails Sent</p>
    </div>
    <div>
      ✉️
      <h2 className='font-bold text-2xl'>47%</h2>
      <p>Avg Open Rate</p>
    </div>
   
   </div>
   <div className='flex gap-10 justify-center'>
   <Link to={"/mail"}><button className='bg-blue-600 rounded-xl py-2 px-10 font-bold '>Start Free</button></Link> 
    <button className='bg-blue-400 rounded-xl py-2 px-10 font-bold '>Watch Demo</button>
    </div>
    </div>
  )
}

export default Hero
