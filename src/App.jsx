import React from 'react'
import Navbar from './Components/Navbar'
import ProductList from './pages/ProductList'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import ProductDetail from './pages/ProductDetail'
import Footer from './Components/Footer'

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ToastContainer, toast, Bounce } from 'react-toastify'

const App = () => {
  return (
    <>
      <Router>

        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce} />

        <div className="min-h-screen bg-blue-950 font-sans">
          <Navbar />

          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
          <Footer />
        </div>
      </Router>

    </>
  )
}

export default App