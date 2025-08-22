import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './Pages/Home.jsx';
import Cars from './Pages/Cars.jsx';
import CarDetails from './Pages/CarDetails.jsx';
import MyBookings from './Pages/MyBookings.jsx';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const isOwnerPath=useLocation().pathname.startsWith("/owner");
  return (
    <>
    {
      !isOwnerPath &&<Navbar setShowLogin={setShowLogin} />
    }
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/cars' element={<Cars />} />
      <Route path='/car-details/:id' element={<CarDetails />} />
      <Route path='/my-bookings' element={<MyBookings />} />
    </Routes>
      
    </>
  )
}

export default App