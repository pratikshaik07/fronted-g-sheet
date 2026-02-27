import React from 'react'
import Navbar from './Components/Navbar'
import Body from './Components/Body'
import Footer from './Components/Footer'  
import Login from './Components/Login'

const App = () => {
  return (
    <div>
      <Navbar />
      <Body />
      <Footer />
      <Login/>
    </div>
  )
}

export default App