import React from 'react'

const Bike1 = () => {
  return (
    <div className='shrink-0 bg-gradient-to-r 
from-[#0F1F26] 
via-[#1F4D45] 
to-[#0F1F26] h-[100%] flex items-center justify-center font-["Helvetica"]  w-[100%]  '>
    <div className=' h-[80%] w-[55%] flex-col text-[#e6e6e6] flex items-center
       justify-between'>
        <img className='h-[70%] mt-11 '  src="https://imgs.search.brave.com/59woDykU2V3bCDtuYxS-mLK2tE_ij3p0XjlLRtzjwaU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly95YW1h/aGFtb3RvcnNwb3J0/cy5jb20vbWVkaWEv/aW1hZ2VzL2ljb25z/L3Byb2R1Y3RzLzI2/X210MDdfbHJnXzEu/cG5n" alt="" />
        <div className=' h-[10%] flex items-center justify-around   w-[100%]'>
          <p>+ TOP FEATURES</p>
          <p>+ GALLERY</p>
          <p>+ SPECS</p>
          <p>+ ACCESSORIES</p>
        </div>
      </div>
      <div className=' pt-20  h-[80%] w-[40%]'>
        <h1 className='text-6xl text-[#dcdcdc] font-bold mb-4'>AEROX</h1>
        <h1 className='text-6xl text-[#d9d9d9] font-bold mb-4'>CONNECTED</h1>
        <h1 className='text-6xl text-[#bcba88cc]  font-bold mb-12'>ABS</h1>
        <p className='text-xl text-[#ffff]'>BASE PRICE</p>
        <h2 className='text-3xl font-bold mb-4 text-[#ffff]'>Rp <span className='text-[#bfbea5e4]'>30,3 Juta</span></h2>
        <button className=' active:scale-95 border-2 px-6 text-xl font-bold text-[#bfbea5e4] py-4 rounded-xl border-[#d1caae]'>FIND A DEALER</button>
      </div>
  </div>
  )
}

export default Bike1
