import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Regpage from "./components/Regpage";
import LoginPage from "./components/loginpage";
import HomePage from "./components/HomePage";
import Cart from "./components/Cart";
import ThankYou from "./components/ThankYou";

class App extends Component {
  state = {
    cartItems: [],
  };

  addToCart = (item) => {
    this.setState((prevState) => ({
      cartItems: [...prevState.cartItems, item],
    }));
  };

  removeFromCart = (id) => {
    this.setState((prevState) => ({
      cartItems: prevState.cartItems.filter((item) => item.id !== id),
    }));
  };

  clearCart = () => {
    this.setState({ cartItems: [] });
  };

  render() {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<Regpage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/home"
            element={
              <HomePage
                addToCart={this.addToCart}
                cartItems={this.state.cartItems}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                cartItems={this.state.cartItems}
                removeFromCart={this.removeFromCart}
                clearCart={this.clearCart}
              />
            }
          />
          <Route path="/thankyou" element={<ThankYou />} />
        </Routes>
      </Router>
    );
  }
}

export default App;
