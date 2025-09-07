
import { useState } from 'react';
import React from 'react';
import './App.css';
import Home from './Home/Home';
import { Routes, Route } from "react-router-dom";
import Aboutus from './Aboutus/Aboutus';
import Contactus from './Contactus/Contactus';
import BeneficiaryLogin from './components/BeneficiaryLogin';
import ShopkeeperLogin from './components/ShopkeeperLogin';
import BeneficiaryDashboard from './components/BeneficiaryDashboard';
import ShopkeeperDashboard from './components/ShopkeeperDashboard';

function App() {
  

  return (
    <>
  
    

<Routes>
  <Route path="/" element={<Home/>} />
  <Route path="/about" element={<Aboutus/>} />
  <Route path="/contact" element={<Contactus/>} />
  <Route path="/beneficiary/login" element={<BeneficiaryLogin />} />
  <Route path="/shopkeeper/login" element={<ShopkeeperLogin />} />
  <Route path="/beneficiary/dashboard" element={<BeneficiaryDashboard />} />
  <Route path="/shopkeeper/dashboard" element={<ShopkeeperDashboard />} />
</Routes>

    </>
  )
}

export default App


