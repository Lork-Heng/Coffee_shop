import React from 'react'
import { Link } from 'react-router-dom'
const Nav = () => {
  return (
    <nav className='navbar navbar-expand-lg navbar-light shadow-sm bg-light sticky-top'>
      <div className='container-fluid m-2'>
        <a href="" className='navbar navbar-brand fw-bold fs-4 ms-4 '>Coffee Shop</a>

        <div>
          <ul className='navbar-nav gap-5 '> 
            {/* Home */}
            <li className='nav-item'>
              {/* <a href="#our-banner" className='nav-link' >Home</a> */}
              <Link to='/' className='nav-link'>Home</Link>
            </li> 
            {/* Menu */}
            <li className='nav-item dropdown'>
              <a href="" className='nav-link dropdown-toggle' role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Menu
                </a>
                <ul className='dropdown-menu'>
                  <li><Link to="/popular" className='dropdown-item'>Popular</Link></li>
                  <li><Link to="/Hotdrink" className='dropdown-item'>Hot Drink</Link></li>
                  <li><Link to="/ColdDrink" className='dropdown-item'>Cold Drink</Link></li>
                  <li><Link to="/Frappe" className='dropdown-item'>Frappe</Link></li>
                 
                </ul>
            </li>
            {/* About Us */}
            <li className='nav-item'>
              {/* <a href="#aboutus " className='nav-link'>About Us</a> */}
              <Link to='/Aboutus' className='nav-link'>About Us</Link>
            </li>
            {/* Contact */}
            <li className='nav-item'>
              {/* <a href=" #our-contact " className='nav-link'>Contact Us</a> */}
              <Link to='/Contactus ' className='nav-link'>Contact Us </Link>
            </li>
            <Link to="/LoginForm" className="btn btn-primary">
                Login
              </Link>

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Nav