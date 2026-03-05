import React from 'react'

const BottamNav = () => {
  return (
    <div className='w-screen h-[10%] bg-gradient-to-r 
from-[#1F4D45] 
via-[#0F1F26] 
to-[#1f4d45] flex items-center text-[#b5b5b5] text-6xl justify-between absolute bottom-0'>
      <div className='flex items-center'>
        <h1><i class="ri-arrow-left-wide-line"></i></h1>
        <h3 className='text-2xl '>Aerox 155 VVA</h3>
      </div>
      <div>
        ...........
      </div>
      <div className='flex items-center'>
        <h3 className='text-2xl'>
          NMax Connected
        </h3>
        <h1>
          <i class="ri-arrow-right-wide-line"></i>
        </h1>
      </div>
    </div>
  )
}

export default BottamNav
