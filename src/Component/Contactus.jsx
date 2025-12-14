import React from 'react'

const Contactus = () => {
  return (
   <>
   
  <section className="contact-section py-5" id='our-contact'>
    <div className="container">
      <h2 className="text-center mb-4">Contact Us</h2>
      <div className="row">
        {/* Contact Info */}
        <div className="col-md-5 mb-4">
          <h5>Our Coffee Shop</h5>
          <p>123 Coffee Street, Phnom Penh, Cambodia</p>
          <p>Phone: +855 12 345 678</p>
          <p>Email: info@coffeeshop.com</p>
          <h6>Opening Hours:</h6>
          <p>Mon - Fri: 7:00 AM - 9:00 PM</p>
          <p>Sat - Sun: 8:00 AM - 10:00 PM</p>
        </div>

        {/* Contact Form */}
        <div className="col-md-7">
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input type="text" className="form-control" id="name" placeholder="Your Name" />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input type="email" className="form-control" id="email" placeholder="Your Email" />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea className="form-control" id="message" rows="4" placeholder="Your Message"></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>
</>

  )
}

export default Contactus