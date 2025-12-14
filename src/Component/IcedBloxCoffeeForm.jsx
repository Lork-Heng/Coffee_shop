import React, { useState } from "react";

const IcedBloxCoffeeForm = () => {
  const [cup, setCup] = useState("Small");
  const [price, setPrice] = useState(2.0);
  const [sugar, setSugar] = useState("50%");
  const [ice, setIce] = useState("Normal");
  const [extras, setExtras] = useState([]);

  const cupPrices = {
    Small: 2.0,
    Medium: 2.5,
    Big: 3.0,
  };

  const extraOptions = [
    { name: "Extra Milk", price: 0.5 },
    { name: "Whipped Cream", price: 0.7 },
    { name: "Caramel Syrup", price: 0.6 },
  ];

  const handleCupChange = (size) => {
    setCup(size);
    setPrice(cupPrices[size]);
  };

  const handleExtrasChange = (extra) => {
    if (extras.includes(extra)) {
      setExtras(extras.filter((e) => e !== extra));
    } else {
      setExtras([...extras, extra]);
    }
  };

  const extrasTotal = extras.reduce((total, item) => total + item.price, 0);
  const totalPrice = (price + extrasTotal).toFixed(2);

  return (
    <div className="container my-4">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "450px" }}>
        <h4 className="fw-bold mb-3 text-center">☕ Iced Blox Coffee</h4>

        {/* Cup Size */}
        <div className="mb-3">
          <h6 className="fw-bold">Cup Size</h6>
          {Object.keys(cupPrices).map((size) => (
            <div className="form-check" key={size}>
              <input
                className="form-check-input"
                type="radio"
                checked={cup === size}
                onChange={() => handleCupChange(size)}
              />
              <label className="form-check-label">
                {size} (${cupPrices[size]})
              </label>
            </div>
          ))}
        </div>

        {/* Sugar Level */}
        <div className="mb-3">
          <h6 className="fw-bold">Sugar Level</h6>
          {["0%", "25%", "50%", "75%", "100%"].map((level) => (
            <div className="form-check" key={level}>
              <input
                className="form-check-input"
                type="radio"
                checked={sugar === level}
                onChange={() => setSugar(level)}
              />
              <label className="form-check-label">{level}</label>
            </div>
          ))}
        </div>

        {/* Ice Level */}
        <div className="mb-3">
          <h6 className="fw-bold">Ice Level</h6>
          {["No Ice", "Less Ice", "Normal", "Extra Ice"].map((level) => (
            <div className="form-check" key={level}>
              <input
                className="form-check-input"
                type="radio"
                checked={ice === level}
                onChange={() => setIce(level)}
              />
              <label className="form-check-label">{level}</label>
            </div>
          ))}
        </div>

        {/* Extras */}
        <div className="mb-3">
          <h6 className="fw-bold">Extras</h6>
          {extraOptions.map((extra) => (
            <div className="form-check" key={extra.name}>
              <input
                className="form-check-input"
                type="checkbox"
                onChange={() => handleExtrasChange(extra)}
              />
              <label className="form-check-label">
                {extra.name} (+${extra.price})
              </label>
            </div>
          ))}
        </div>

        {/* Add to Cart */}
        <button
          className="btn btn-success w-100"
          onClick={() =>
            console.log({
              cup,
              sugar,
              ice,
              extras,
              totalPrice,
            })
          }
        >
          Add to Cart (${totalPrice})
        </button>
      </div>
    </div>
  );
};

export default IcedBloxCoffeeForm;
