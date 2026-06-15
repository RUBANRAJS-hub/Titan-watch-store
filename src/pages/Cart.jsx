import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartSubtotal } = useCart();

  // Shipping is free for this demo
  const shippingFee = 0;
  const totalAmount = cartSubtotal + shippingFee;

  const handleCheckoutMock = () => {
    alert("Thank you for exploring! The checkout process is disabled since this is a local portfolio e-commerce demo website.");
  };

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>
        <div className="section-divider-left"></div>

        {cartItems.length > 0 ? (
          <div className="cart-layout">
            {/* Cart Items List */}
            <div className="cart-items-section">
              <div className="cart-headers">
                <span className="header-product">Product</span>
                <span className="header-price">Price</span>
                <span className="header-quantity">Quantity</span>
                <span className="header-total">Subtotal</span>
              </div>

              <div className="cart-items-list">
                {cartItems.map((item) => {
                  const { product, quantity } = item;
                  const itemSubtotal = product.price * quantity;

                  return (
                    <div key={product.id} className="cart-item-row">
                      {/* Product details */}
                      <div className="cart-item-product">
                        <img src={product.image} alt={product.name} className="cart-item-image" />
                        <div className="cart-item-details">
                          <h3 className="cart-item-name">{product.name}</h3>
                          <span className="cart-item-category">{product.category}</span>
                          <button 
                            className="btn-remove-item"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`Remove ${product.name} from cart`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      {/* Unit Price */}
                      <div className="cart-item-price">
                        <span className="mobile-only-label">Price: </span>
                        <span>₹{product.price.toLocaleString('en-IN')}</span>
                      </div>

                      {/* Quantity Selector */}
                      <div className="cart-item-quantity">
                        <span className="mobile-only-label">Qty: </span>
                        <div className="quantity-controls">
                          <button 
                            className="qty-btn"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            disabled={quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            &minus;
                          </button>
                          <span className="qty-value">{quantity}</span>
                          <button 
                            className="qty-btn"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Item Subtotal */}
                      <div className="cart-item-total">
                        <span className="mobile-only-label">Subtotal: </span>
                        <strong>₹{itemSubtotal.toLocaleString('en-IN')}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cart Summary */}
            <div className="cart-summary-section">
              <div className="summary-card">
                <h3>Order Summary</h3>
                <div className="summary-divider"></div>
                
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="shipping-free">FREE</span>
                </div>
                
                <div className="summary-row">
                  <span>Taxes (GST Included)</span>
                  <span>18%</span>
                </div>

                <div className="summary-divider"></div>

                <div className="summary-row total-row">
                  <span>Total Amount</span>
                  <strong>₹{totalAmount.toLocaleString('en-IN')}</strong>
                </div>

                <button 
                  onClick={handleCheckoutMock}
                  className="btn btn-primary btn-block btn-checkout"
                >
                  Proceed to Checkout
                </button>
                
                <div className="back-to-shop-link">
                  <Link to="/products">&larr; Continue Shopping</Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="empty-cart-state">
            <div className="empty-cart-icon-wrapper">
              <svg className="empty-cart-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
            </div>
            <h2>Your cart is currently empty.</h2>
            <p>Before you can checkout, you must add some products to your shopping cart. You will find a lot of interesting premium watches on our products page.</p>
            <Link to="/products" className="btn btn-primary">
              Return to Shop
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
