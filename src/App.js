import React, { useState } from "react";
import "./App.css";
import data from "./data.json";

function App() {
  const [cartItems, setCartItems] = useState([
    { ...data[3], quantity: 1 },
    { ...data[1], quantity: 3 },
    { ...data[8], quantity: 2 },
  ]);

  const addToCart = (dessert) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.name === dessert.name);
      if (existingItem) {
        return prevItems.map((item) =>
          item.name === dessert.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...dessert, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (dessertName) => {
    setCartItems(prevItems => prevItems.filter(item => item.name !== dessertName))
  };

  const updateQuantity = (dessertName, newQuantity) => {
    if(newQuantity === 0) {
      removeFromCart(dessertName);
      return
    }
    setCartItems(prevItems => prevItems.map(item => 
      item.name === dessertName ? {...item, quantity: newQuantity} : item
    ))
  }

  const updateQuantityFromMenu = (dessertName, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(dessertName);
      return;
    }
    
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.name === dessertName);
      if (existingItem) {
        return prevItems.map((item) =>
          item.name === dessertName ? { ...item, quantity: newQuantity } : item
        );
      } else {
        const dessert = data.find((item) => item.name === dessertName);
        return [...prevItems, { ...dessert, quantity: newQuantity }];
      }
    });
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const getOrderTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartQuantity = (dessertName) => {
    const cartItem = cartItems.find(item => item.name === dessertName);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <div className="app">
      <div className="card-bg">
        {/* Dessert Menu Section */}
        <div className="dessert-menu">
          <h1>Desserts</h1>
          <div className="menu-list">
            {data.map((dessert, index) => {
              const cartQuantity = getCartQuantity(dessert.name);
              
              return (
                <div key={index} className="dessert-item">
                  <img
                    src={dessert.image.thumbnail}
                    alt={dessert.name}
                    className="dessert-image"
                  />
                  
                  
                  {cartQuantity === 0 ? (
                    <button
                      className="add-to-cart-btn"
                      onClick={() => addToCart(dessert)}
                    >
                      <img src="./assets/images/icon-add-to-cart.svg" alt="Add to cart" />
                      Add to Cart
                    </button>
                  ) : (
                    <div className="quantity-controls-menu">
                      <button
                        className="quantity-btn-menu"
                        onClick={() => updateQuantityFromMenu(dessert.name, cartQuantity - 1)}
                      >
                        -
                      </button>
                      <span className="quantity-display-menu">{cartQuantity}</span>
                      <button
                        className="quantity-btn-menu"
                        onClick={() => updateQuantityFromMenu(dessert.name, cartQuantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  )}

                  <div className="dessert-info">
                    <h2 className="dessert-category">{dessert.category}</h2>
                    <h2 className="dessert-name">{dessert.name}</h2>
                    <p className="dessert-price">${dessert.price.toFixed(2)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart Card */}
        <div className="cart-content">
          <h1 className="cart-title">Your Cart ({getTotalItems()})</h1>
          {/* Item Details */}
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                
                <div className="item-details">
                  <h2 className="item-name">{item.name}</h2>
                  {/* item prices */}
                  <div className="item-prices">
                    <span className="quantity">{item.quantity}x</span>
                    <span className="price-per-item">
                      @${item.price.toFixed(2)}
                    </span>
                    <span className="item-total">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>

                

                <button 
                  className="remove-button"
                  onClick={() => removeFromCart(item.name)}
                >
                  <img src="./assets/images/icon-remove-item.svg" alt="Remove" />
                </button>
              </div>
            ))}
          </div>

          {/* Order Total */}
          <div className="cart-total">
            <div className="total-line">
              <span>Order Total</span>
              <span className="total-amount">${getOrderTotal().toFixed(2)}</span>
            </div>
            <p className="carbon-neutral">This is a carbon-neutral delivery</p>
          </div>
          <button className="checkout-button">Confirm Order</button>
        </div>
      </div>

      <div className="attribution">
        Challenge by{" "}
        <a
          href="https://www.frontendmentor.io?ref=challenge"
          target="_blank"
          rel="noopener noreferrer"
        >
          Frontend Mentor
        </a>
        . Coded by <a href="#/">Ka Fong Leong</a>.
      </div>
    </div>
  );
}

export default App;