import React from 'react'
import { useState } from 'react'

const Nav = () => {
    const[nav,setnav]=useState(["Home","Features","pricing","Get Started"])
  return (
    <div className='bg-blue-50'>
        <div className='justify-between items-center p-4 flex'>
     <h1 className='font-bold text-blue-400 text-2xl'>📨BulkMail Pro</h1>
     <ul className='md:flex hidden gap-3 text-gray-400 font-bold'>
       {nav.map(function(item,idx)
       {
        return <li className='hover:text-blue-400' key={idx}>{item}</li>
       })}
     </ul>
     <button className='bg-blue-600 hidden md:flex text-white font-bold rounded-xl py-2 px-1'>⚡ Start Free Trial </button>
   </div>
    </div>
  )
}

export default Nav
