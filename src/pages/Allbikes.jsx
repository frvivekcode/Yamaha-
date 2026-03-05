import React from 'react'
import Bike1 from './Bike1'
import Bike2 from './Bike2'

const Allbikes = () => {
  return (
   <div className='bg-gradient-to-r 
from-[#0F1F26] 
via-[#1F4D45] 
to-[#0F1F26] h-[100%]   w-[100%] flex overflow-x-auto  scroll-smooth  '>
  
      <Bike1/>
      <Bike2/>

    </div>
  )
}

export default Allbikes
