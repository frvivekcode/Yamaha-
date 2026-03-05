import React, { useState } from 'react'
const Dealer = () => {
  const [Name, setName] = useState("")
  const Getdata=()=>{
  setName(' ')    
  }
  return (
    <div className=' bg-gradient-to-r 
from-[#0F1F26] 
via-[#1F4D45] 
to-[#0F1F26]
 h-[100%] text-white flex items-center flex-col pt-40  w-[100%] '>
      
       <h1 className='text-6xl font-bold mb-7'>FIND A DEALER</h1>
       <p className= ' text-[#ffffffc0] mb-5 w-140 text-xl text-center'>Connecting you with authorized showrooms across the country for the best service experience.</p>
        <div className='border-1 border-[#fdfdfd31]  bg-[#ffffff0d] mb-13 flex items-center pl-8   h-17 rounded-4xl w-[60%]'>
          <input value={Name} onChange={(elem)=>{
            setName(elem.target.value)
          }} type="text" placeholder='Search Dealer  Name' className='  border-none outline-none mr-1 w-[82%] h-[80%]' />
          <button onClick={()=>{
            Getdata()
          }} className='px-11 py-2 bg-[#ffff] text-[#000]  active:scale-95 user-invalid: rounded-4xl'>Search</button>
        </div>
        <div className=' h-[37%] w-[70%]  flex items-center justify-between'>
           <div className='border-1 border-[#fdfdfd31] p-3 bg-[#ffffff0d] h-[100%] rounded-2xl w-[47%]'>
            <div className='flex items-center mb-4 justify-between '>
              <h1 className='text-2xl'>METRO YAMAH CENTER </h1>
              <button className='px-3 py-1 rounded-sm border-1 border-[#008247]'>AVAILABLE</button>
            </div>
            <p className='w-[90%] text-[#b6b6b6] mb-13'>Jl. Boulevard Gading Serpong Kav. M5 No. 9-10, Tangerang, Banten 15810</p>
            
            <div className='flex items-center justify-between'>
              <div className='h-auto'>
                <p className='text-[#b6b6b6] text-[14px] mb-0 '>CONTACT</p>
              <h3 className='mt-0 '>+62 21 5421 1111</h3>
              </div>
              <button className='px-3 py-1 rounded-sm border-1 border-[#76bf09] text-[#76bf09]'>GET DIRECTION</button>
            </div>
           </div>

             <div className='border-1 border-[#fdfdfd31] p-3 bg-[#ffffff0d] h-[100%] rounded-2xl w-[47%]'>
            <div className='flex items-center mb-4 justify-between '>
              <h1 className='text-2xl uppercase'>Vivek Motor Utama </h1>
              <button className='px-3 py-1 rounded-sm border-1 text-[#979797] text-sm border-[#9e9e9e]'>CLOSEED</button>
            </div>
            <p className='w-[90%] text-[#b6b6b6] mb-17'>Kawasan Industri Pulogadung, Jl. Lumbu No. 1, Jakarta Timur

</p>
            
            <div className='flex items-center justify-between'>
              <div className='h-auto'>
                <p className='text-[#b6b6b6] text-[14px] mb-0 '>CONTACT</p>
              <h3 className='mt-0 '>+62 21 4603 456</h3>
              </div>
              <button className='px-3 py-1 rounded-sm border-1 border-[#76bf09] text-[#76bf09]'>GET DIRECTION</button>
            </div>
           </div>
        </div>
    </div>
  )
}

export default Dealer
