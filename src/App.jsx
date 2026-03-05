import React from 'react'
import LeftNav from './Components/LeftNav'
import BottamNav from './Components/BottamNav'
import Nav from './Components/Nav'
import HomePage from './pages/HomePage'
// import HomePage from './Components/HomePage'

const App = () => {
  return (
    <div className='h-screen bg-[#545454] flex items-center justify-center relative'>
      <Nav/>
      <HomePage/>
      <LeftNav/>
      <BottamNav/>

    </div>
  )
}

export default App
