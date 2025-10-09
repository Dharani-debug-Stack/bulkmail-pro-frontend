import React from 'react'
import { Link } from 'react-router'

const PrisePlan = () => {
  return (
    <div className=' text-center'>
      <h3 className='text-blue-500 mt-10 bg-purple-100 w-fit mx-auto rounded-xl py-2 px-5'> ⭐Simple Pricing</h3>
    <h2 className='font-bold text-5xl'>Choose your perfect </h2>
    <h2 className='font-bold text-blue-500 text-5xl'>Email Marketing Plan</h2>
    <p className='m-10 text-gray-400'> start free, scale you grow. No hidden fees, no surprises. Cancel or upgrade anytime.</p>
<div className='flex gap-10 justify-center'>

<div className='border rounded-2xl w-fit p-3 shadow-xl space-y-4'>
    <h1 className='font-bold text-black'>Starter</h1>
    <p className='text-gray-500'>Perfect for small busineses and startups</p>
    <p className='text-gray-500'><span className='font-bold text-black text-2xl'>$0</span>/month</p>
   <Link to={"/mail"}> <button className='bg-blue-50 text-black rounded-xl py-2 px-10 font-bold '>Start Free</button>
   </Link> 

     <ul className='text-gray-500 text-left m-3 space-y-3'>
        <li>✅Up to 50 emails/day</li>
        <li>✅500 contacts</li>
        <li>✅Basic templates</li>
        <li>✅Email support</li>
     </ul>
</div>

{/* <div className='border rounded-2xl w-fit p-3 shadow-xl space-y-4'>
    <h2 className='bg-blue-500 text-white rounded-xl font-bold'>👑Most Popular</h2>
    <h1 className='font-bold text-black'>Professional</h1>
    <p className='text-gray-500'>Most popular for growth business</p>
    <p className='text-gray-500 mb-3'><span className='font-bold text-black text-2xl'>$49</span>/month <span className='bg-blue-500 text-white rounded-xl p-2 '>Ai Chatbot</span></p>
 <Link to={"/chatbot"}> <button className='bg-blue-500 text-white rounded-xl py-2 px-10 font-bold '>Start Free Trial⚡</button></Link>   

     <ul className='text-gray-500 text-left m-3 space-y-3'>
        <li>✅Up to 200 emails/day</li>
        <li>✅1000 contacts</li>
        <li>✅premium templates</li>
        <li>✅priority support</li>
     </ul>
</div> */}
</div>


    
    </div>
   
  )
}

export default PrisePlan
