import React, { Component } from "react";
import { Link } from "react-router-dom";
import "./index.css";

class ThankYou extends Component {
  render() {
    return (
      <div className="thankyou-page">
        <div className="thankyou-card">
          <h1>🎉 Thank You for Your Order!</h1>
          <p>Your order has been placed successfully.</p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
            alt="Success"
            className="thankyou-img"
          />
          <Link to="/home">
            <button className="home-btn">🏠 Back to Home</button>
          </Link>
        </div>
      </div>
    );
  }
}

export default ThankYou;
