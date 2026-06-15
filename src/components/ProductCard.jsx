import React from 'react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { name, price, description, image, category } = product;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <div className="product-card">
      <div className="product-card-image-wrapper">
        <img src={image} alt={name} className="product-card-image" loading="lazy" />
        {category && <span className="product-card-tag">{category}</span>}
      </div>
      
      <div className="product-card-content">
        <h3 className="product-card-title">{name}</h3>
        <p className="product-card-description">{description}</p>
        
        <div className="product-card-footer">
          <span className="product-card-price">₹{price.toLocaleString('en-IN')}</span>
          <button 
            onClick={handleAddToCart}
            className="btn btn-secondary btn-sm btn-add-to-cart"
            aria-label={`Add ${name} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
