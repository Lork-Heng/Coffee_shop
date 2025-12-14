import React from 'react'
import { Link } from 'react-router-dom';

const Menu = () => {
  return (
    <div className='Menu ' id='Our-Menu'>
    
    <div className="container-flude py-4 ">
            <div>
                <h1 className='text-center mb-4' > Our Menu </h1>
            </div>

        {/* Header + Search Row */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="m-0">Popular</h2>

                <form className="d-flex" role="search">
                    <input
                        className="form-control me-2"
                        type="search"
                        placeholder="Search..."
                        aria-label="Search"
                        style={{ minWidth: "200px" }}
                    />
                    <button className="btn btn-primary" type="submit">
                        Search
                    </button>
                </form>
            </div>

       {/* Layout card */}
<div className="container py-5 ">
  <div
    className="d-flex gap-3"
    style={{
      overflowX: "auto",
      whiteSpace: "nowrap",
      scrollSnapType: "x mandatory",
      paddingBottom: "10px"
    }}
  >
    {/* Card 1 */}
    <div
      className="card shadow-sm"
      style={{
        minWidth: "50%",          // mobile = 2 cards
        scrollSnapAlign: "start"
      }}
    >
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 1</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
       {/* <button className='btn btn-outline-primary w-100'>Deatail</button> */}
        <Link
          to="/CoffeeForm"
          className="btn btn-outline-primary w-100"
        >
          Detail
        </Link>

      </div>
    </div>

    {/* Card 2 */}
    <div
      className="card shadow-sm"
      style={{
        minWidth: "50%",          
        scrollSnapAlign: "start"
      }}
    >
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 2</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 3 */}
    <div
      className="card shadow-sm"
      style={{
        minWidth: "50%",          
        scrollSnapAlign: "start"
      }}
    >
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 3</h5>
        <p className="card-text text-muted">Ice Latte</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 4 */}
    <div
      className="card shadow-sm"
      style={{
        minWidth: "50%",          
        scrollSnapAlign: "start"
      }}
    >
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 4</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* អ្នកអាចបន្ថែម Card 5, 6 ... ដោយដៃ */}
  </div>

  {/* Responsive CSS */}
  <style>{`
    @media (min-width: 992px) {
      .card {
        min-width: 25% !important;  /* Desktop = 4 cards */
      }
    }
  `}</style>
</div>


        {/* scoll x */}
<div className="container py-5">
  <div className='allitem'>All Item</div>

  {/* Card Wrapper ដែល scroll Y */}
  <div
    className="card-wrapper"
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)", // 4 cards (Desktop)
      gap: "16px",
      maxHeight: "600px", // កំណត់កំពស់
      overflowY: "auto", // scroll Y
      paddingRight: "10px",
      border: "1px solid #ccc" // ដើម្បីមើលក្រឡាចត្រង្គ
    }}
  >
    {/* Card 1 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 1</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 2 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 2</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 3 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 3</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 4 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 4</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>
     {/* Card 1 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 1</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 2 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 2</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 3 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 3</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 4 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 4</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>
     {/* Card 1 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 1</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 2 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 2</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 3 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 3</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 4 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 4</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>
     {/* Card 1 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 1</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 2 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 2</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 3 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 3</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* Card 4 */}
    <div className="card shadow-sm">
      <img
        src="https://i.pinimg.com/1200x/f3/35/3d/f3353da22218a4de90629ea801d6d0ff.jpg"
        className="card-img-top"
        alt="Food"
        style={{ height: "180px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">Food 4</h5>
        <p className="card-text text-muted">Tasty food.</p>
        <h5 className="text-primary">$9.99</h5>
        <button className="btn btn-outline-primary w-100">Detail</button>
      </div>
    </div>

    {/* អ្នកអាចបន្ថែម card 5, 6 ... ដើម្បី scroll បាន */}
  </div>

  {/* Responsive CSS */}
  <style>{`
    @media (max-width: 992px) {
      .card-wrapper {
        grid-template-columns: repeat(2, 1fr); /* Tablet = 2 cards */
      }
    }

    @media (max-width: 576px) {
      .card-wrapper {
        grid-template-columns: repeat(1, 1fr); /* Mobile = 1 card */
      }
    }
  `}</style>
</div>
    </div>
    </div>
  )
}

export default Menu