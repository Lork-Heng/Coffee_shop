import React from 'react'
import Header from './Component/Header'
import Banner from './Component/Banner'
import Nav from './Component/Nav'
import Menu from './Component/Menu'
import Aboutus from './Component/Aboutus'
import Footer from './Component/Footer'
import Contactus from './Component/Contactus'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HotDrink from './Component/HotDrink'
import Form from './Component/Form'
import IcedBloxCoffeeForm from './Component/IcedBloxCoffeeForm'
import ColdDrink from './Pages/ColdDrink'
import Frappe from './Pages/Frappe'


const App = () => {
  return (
    

       
   <BrowserRouter>
    <Nav/>
    <Routes>
      <Route path='/' element={
        <div>
          
       <Banner/>
        <Menu/>
        <Aboutus/>
        <Contactus/>
        <Footer/>
        </div>

      }/>
     {/* ===================================== */}
      <Route path='/Hotdrink' element={
        <HotDrink/>
      }/>

      {/* Form Login  */}
       <Route path='/LoginForm' element={
        <Form/>
      }/>

      {/* Ice Block */}
       <Route path='/CoffeeForm' element={
        <IcedBloxCoffeeForm/>
      }/>

      <Route 
      path='/popular'
      element={
        <Menu/>
      }
      />
      <Route path='/ColdDrink' element={
        <ColdDrink/>
      }/>
      <Route path='/Frappe' element={
       <Frappe/>
      }/>
      <Route path='/Aboutus'element={
        <Aboutus/>
      }/>
  <Route path='/Contactus' element={
   <div>
     <Contactus/>
    <Footer/>
   </div>
  }/>

    </Routes>
   </BrowserRouter>





    // <>
    // <BrowserRouter>
    
    
    
    // </BrowserRouter>
    
    
    // </>




    
  )
}

export default App