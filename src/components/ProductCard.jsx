import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title.slice(0, 40)}...</h3>
      <p>${product.price}</p>
      <small>{product.category}</small>
      <p><button class="btn btn-primary">Add to Cart</button></p>
    </div>
  );
};

export default ProductCard;
