import React from 'react'

const Footer = () => {
  return (
    <>
  <footer
    className="bg-dark text-white pt-4 pb-4 mt-auto"
    style={{ fontFamily: "Arial, sans-serif" }}
  >
    <div className="container">
      {/* Row 1: About & Links */}
      <div className="row">
        <div className="col-md-4 mb-3">
          <h5>About Us</h5>
          <p>We provide tasty food and fast delivery to your door.</p>
        </div>

        <div className="col-md-4 mb-3">
          <h5>Quick Links</h5>
          <ul className="list-unstyled">
            <li><a href="#" className="text-white text-decoration-none">Home</a></li>
            <li><a href="#" className="text-white text-decoration-none">Menu</a></li>
            <li><a href="#" className="text-white text-decoration-none">Contact</a></li>
          </ul>
        </div>

        <div className="col-md-4 mb-3">
          <h5>Follow Us</h5>
          <div className="d-flex gap-2">
            <a href="#" className="text-white fs-4"><i className="bi bi-facebook"></i></a>
            <a href="#" className="text-white fs-4"><i className="bi bi-twitter"></i></a>
            <a href="#" className="text-white fs-4"><i className="bi bi-instagram"></i></a>
          </div>
        </div>
      </div>

      <hr className="bg-white" />

      {/* Row 2: Copyright */}
      <div className="row">
        <div className="col text-center">
          <p className="mb-0">&copy; 2025 Your Company. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
</>

  )
}

export default Footer