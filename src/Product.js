
import { useState } from "react";
import "./App.css";

const Product = ({
  id,
  title,
  price,
  category,
  brand,
  stock,
  thumbnail,
  rating,
  availabilityStatus,
  deleteProduct,
  updatePrice,
}) => {
  let [newPrice, setNewPrice] = useState("");

  return (
    <div className="card">
      <img src={thumbnail} alt="" className="image" />

      <h2>{title}</h2>

      <p>
        <b>Category:</b> {category}
      </p>

      <p>
        <b>Brand:</b> {brand}
      </p>

      <p>
        <b>Price:</b> ₹{price}
      </p>

      <p>
        <b>Rating:</b> ⭐ {rating}
      </p>

      <p>
        <b>Stock:</b> {stock}
      </p>

      <p>
        <b>Status:</b> {availabilityStatus}
      </p>

      <input
        type="number"
        placeholder="Enter New Price"
        value={newPrice}
        onChange={(e) => setNewPrice(e.target.value)}
      />

      <button onClick={() => updatePrice(id, newPrice)}>
        Update Price
      </button>

      <button onClick={() => deleteProduct(id)}>Delete</button>
    </div>
  );
};

export default Product;