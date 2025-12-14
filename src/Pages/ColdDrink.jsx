import React from 'react'

const ColdDrink = () => {
  return (
    <>
    <h1 className='fw-bold text-center '>Cold Drink</h1>
    <hr />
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


    </>
  )
}

export default ColdDrink