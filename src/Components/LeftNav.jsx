import React from 'react'

const LeftNav = () => {
  return (
    <div className='h-[90%] bg-gradient-to-b 
from-[#0F1F26] 
via-[#1F4D45] 
to-[#0F1F26] flex flex-col items-center pt-5 z-20 absolute top-0 left-0 w-[80px]'>
      <h1 className='text-[#ffff] text-5xl mb-25'><i class="ri-menu-line"></i></h1>
      <div className='gap-9 flex flex-col'>
        <h1 className='text-4xl text-[#ffff] '><i class="ri-instagram-line"></i></h1>
        <h1 className='text-4xl text-[#ffff] '><i class="ri-twitter-fill"></i></h1>
        <h1 className='text-4xl text-[#ffff] '><i class="ri-facebook-fill"></i></h1>
      </div>
    </div>
  )
}

export default LeftNav
