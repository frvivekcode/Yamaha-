import React from 'react'
import Bike1 from '../pages/Bike1'
import Bike2 from '../pages/Bike2'
import { Route, Routes } from 'react-router-dom'
import Allbikes from './Allbikes'
import Dealer from './Dealer'
import PartsAndWear from './PartsAndWear'
import About from './About'

const HomePage = () => {
  return (
   <div className='bg-gradient-to-r 
from-[#0F1F26] 
via-[#1F4D45] 
to-[#0F1F26] h-[100%]   w-[100%]  '>
  
    <Routes>
        <Route path='/' element={<Allbikes/>}/>
        <Route path='/dealer' element={<Dealer/>}/>
        <Route path ='/partsAndWear' element={<PartsAndWear/>}/>
        <Route path='/about' element={<About/>}/>
    </Routes>
    
    </div>
  )
}

export default HomePage
