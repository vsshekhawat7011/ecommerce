import { useState } from 'react'
import './App.css'
import Header from './common/header'
import Home from './pages/home'
import About from './pages/about'
import Contact from './pages/contact'
import Product from './pages/product'
import Footer from './common/footer'
import Productdetails from './pages/productdetails'
import Checkout from './pages/checkout'

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Contextapi from './common/contextfile/contextapi'
import Addtocart from './pages/addtocart'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     

      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/product' element={<Product />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/product/:slug' element={<Productdetails />}></Route>
        <Route path='/mycart' element={<Addtocart />}></Route>
        <Route path='/checkout' element={<Checkout/>}></Route>

      </Routes>

      
    






    </>
  )
}

export default App
