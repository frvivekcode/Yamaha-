import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='px-12 bg-gradient-to-r 
from-[#0F1F26] 
via-[#1F4D45] 
to-[#0F1F26] w-[94.9%] flex items-center justify-between h-[10%] absolute top-0 right-0'>
      <div><h1 className='text-4xl text-[#ffff] font-bold'>YAMAHA</h1></div>
      <div className='flex items-center gap-20'>
        <Link className='text-xl text-[#ffff]' to='/Dealer'>DEALER</Link>
        <Link className='text-xl font-bold text-[#ffff]' to="/">PRODUCT</Link>
        <Link className='text-xl text-[#ffff]' to="/PartsAndWear">PARTS $ WEAR</Link>
        <Link className='text-xl text-[#ffff]' to="/about">ABOUT US </Link>
        <Link className='text-xl text-[#ffff]' to="#">ENG <i class="ri-arrow-down-wide-fill"></i></Link>
      </div>
    </div>
  )
}

export default Nav
