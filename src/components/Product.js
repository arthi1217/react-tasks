import React, { useState } from "react";

const Product = () => {
  const [product, setProduct] = useState({
    name: "Laptop",
    price: 50000,
    brand: "HP"
  });

  const updateProduct = () => {
    setProduct({ ...product, price: 45000, brand: "Dell" });
  };

  return (
    <div>
      <h2>Product</h2>
      <p>{product.name}</p>
      <p>{product.price}</p>
      <p>{product.brand}</p>
      <button onClick={updateProduct}>Update</button>
    </div>
  );
};

export default Product;