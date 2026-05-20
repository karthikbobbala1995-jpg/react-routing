import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Product from './Components/Product'
import Footer from './Components/Footer'
import ProductDetails from './Components/ProductDetails';
import Cart from './Components/Cart'
function App() {
  const [cartItems, setCartItems] = useState([]);

    const addToCart = (product, quantity) => {
    setCartItems((prev) => [...prev, { ...product, quantity }]);
  };

  return (
    <>
     <Header  cartCount={cartItems.length}/>

      <Routes>
        <Route path='/' element={<Product />} />
        <Route path='/product' element={<Product />} />
        <Route path="/product/:productId" element={<ProductDetails addToCart={addToCart} />} /> 
        <Route path='/cart' element={<Cart/>}/>     
</Routes>

      <Footer />
    </>
  )
}

export default App
