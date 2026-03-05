import React from 'react'

const About = () => {
  return (
    <div className='bg-gradient-to-r 
from-[#0F1F26] 
via-[#1F4D45] 
to-[#0F1F26]
 h-[100%] text-white flex items-center flex-col pt-10  w-[100%]'>
  <h1 className='uppercase text-[200px] fixed text-[#b0b0b028] font-bold'>Heritage</h1>
      <h1 className='text-6xl font-bold mt-30 mb-4 uppercase'>Reving Your Heart</h1>
      <div className='flex mb-12 uppercase gap-7 text-[#a5a5a5]'>
        <p>Innovation</p>
        <p>•</p>
        <p>Passion</p>
        <p>•</p>
        <p>Performance</p>
      </div>
      <div className='flex w-[90%] pl-20  mx-auto gap-10  h-100 '>
        <div className=' bg-center bg-cover  bg-[#36637d] h-[100%] bg-[url("https://i.pinimg.com/736x/84/40/ff/8440ffdd81ac0b249bcd95a26c2965a9.jpg")] w-[50%] rounded-3xl'></div>
        <div className='bg-[#45454500] h[100%] w-[50%]'>
          <div className='border-1   mb-5 border-[#727272] bg-[#ffffff1f] p-6  rounded-3xl h-[35%] w-[100%]'>
            <p className='uppercase text-[13px] font-bold text-[#8d863d]'>Our Mission</p>
            <h3 className='text-[23px]'>"To create value that exceeds customer expectations and enriches their lives through innovation and passion."</h3>
          </div>
          <div className='flex mb-4 justify-between'>
            <div className='h-30 border-1 border-[#c8c974] w-[48%] rounded-2xl p-8 bg-[#ffffff13]'>
              <h1 className='text-white text-3xl font-bold'>60+</h1> 
              <p className='text-[#828282] uppercase'>Years of Excellence</p>
            </div>
             <div className='h-30 border-1 border-[#c8c974] w-[48%] rounded-2xl p-8 bg-[#ffffff13]'>
              <h1 className='text-white text-3xl font-bold'>180</h1> 
              <p className='text-[#828282] uppercase'>Countries Served</p>
            </div>
          </div>
          <p className='text-[15px] mb-4 text-[#b4b4b4b7]'> We believe a motorcycle is more than just a machine. It’s an extension of the rider. Every curve, every engine roar, and every technological leap is designed to deliver the "Kando"—the feeling of deep satisfaction and intense excitement.</p>
          <button className='uppercase px-10 py-3 hover:bg-[#f6ffa38e] rounded-3xl text-[11px] font-bold text-[#000] bg-[#ffffffdd]'>view global journy</button>
        </div>
      </div>
    </div>
  )
}

export default About
