import React from 'react'

const Aboutus = () => {
  return (
  <>
  <section className="about-us-section py-5 " id='aboutus'>
    <div className="container">
      <div className="row align-items-center">
        {/* Image */}
        <div className="col-md-6 mb-4 mb-md-0 Imagestyle">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
            alt="Coffee Shop"
            className="img-fluid rounded shadow"
            
          />
        </div>

        {/* Text */}
        <div className="col-md-6">
          <h2 className="mb-3 text-center fw-bold py-5 ">About Our Coffee Shop</h2>
          <p className='fs-5'>
            Welcome to our cozy coffee shop! We are passionate about brewing the perfect cup of coffee
            with high-quality beans sourced from around the world. Our mission is to create a warm and
            relaxing environment for everyone to enjoy a moment of happiness with friends, family, or
            even alone with a book.
          </p>
          <p className='fs-5'>
            We also offer fresh pastries and light snacks to complement your coffee. Come and experience
            the unique aroma and taste of our carefully crafted beverages!
          </p>
          <button className="btn btn-primary mt-4">Learn More</button> 
        </div> 
      </div>
    </div>
  </section>
</>

  )
}

export default Aboutus