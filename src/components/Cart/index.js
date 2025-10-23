import React, { Component } from "react";
import { Link, Navigate } from "react-router-dom";
import "./index.css";

class Cart extends Component {
  state = {
    orderPlaced: false,
    redirectToThankYou: false,
  };

  handleOrder = () => {
    if (this.props.cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    this.setState({ orderPlaced: true });
    this.props.clearCart();

    setTimeout(() => this.setState({ redirectToThankYou: true }), 2000);
  };

  render() {
    const { cartItems, removeFromCart } = this.props;
    const { orderPlaced, redirectToThankYou } = this.state;

    if (redirectToThankYou) return <Navigate to="/thankyou" replace />;

    const totalCost = cartItems.reduce((sum, item) => sum + item.price, 0);

    return (
      <div className="cart-page">
        <h1>🛒 Your Cart</h1>

        {cartItems.length === 0 ? (
          <p>No items in your cart yet.</p>
        ) : (
          <>
            <div className="cart-list">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-info">
                    <h3>{item.title}</h3>
                    <p>${item.price.toFixed(2)}</p>
                    <button onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Total: ${totalCost.toFixed(2)}</h3>
              <button className="order-btn" onClick={this.handleOrder}>
                🛍️ Place Order
              </button>
            </div>

            {orderPlaced && <p className="success-msg">✅ Placing your order...</p>}
          </>
        )}

        <div className="cart-actions">
          <Link to="/home">
            <button className="back-btn">⬅ Back to Home</button>
          </Link>
        </div>
      </div>
    );
  }
}

export default Cart;
