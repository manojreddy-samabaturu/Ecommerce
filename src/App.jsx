import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Order  from './pages/Order'
import Filter from './pages/Filter'

function App() {
  const [order ,setOrder] = useState(null)
 

  return (
    <>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/shop' element={<Shop/>} />
      <Route path='/cart' element={<Cart/>} />
      <Route path='/checkout' element={<Checkout  setOrder={setOrder}/>} />
      <Route path='/orderConfirmation' element={<Order order={order}/>} />
      <Route path='/filter' element={<Filter/>} />

      

    </Routes>
    <Footer />
    </BrowserRouter>
      
    </>
  )
}

export default App
