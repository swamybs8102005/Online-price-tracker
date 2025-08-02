import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'

const App = () => {
  return (
    <div className='bg-slate-900 h-screen'>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/product' element={<Product/>}/>
      </Routes>
    </div>
  )
}

export default App
