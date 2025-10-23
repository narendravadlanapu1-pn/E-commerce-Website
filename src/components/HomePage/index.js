import React, { Component } from "react";
import { Link, Navigate } from "react-router-dom";
import "./index.css";

class HomePage extends Component {
  state = {
    products: [],
    loading: true,
    redirectToCart: false,
    redirectToLogin: false, // for logout
  };

  componentDidMount() {
    this.getFakeData();
  }

  getFakeData = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      this.setState({ products: data, loading: false });
    } catch (error) {
      console.error("Error fetching products:", error);
      this.setState({ loading: false });
    }
  };

  handleAddToCart = (item) => {
    this.props.addToCart(item);
    this.setState({ redirectToCart: true });
  };

  handleLogout = () => {
    // Clear any stored user info here if needed
    // For example: localStorage.removeItem("userToken");
    this.setState({ redirectToLogin: true });
  };

  render() {
    const { products, loading, redirectToCart, redirectToLogin } = this.state;

    if (redirectToCart) return <Navigate to="/cart" replace />;
    if (redirectToLogin) return <Navigate to="/login" replace />;

    if (loading)
      return <h2 style={{ textAlign: "center", marginTop: "100px" }}>🌀 Loading Products...</h2>;

    return (
      <div className="home-container">
        <header className="home-header">
          <h1>🛍️ FakeStore</h1>
          <div className="header-buttons">
            <Link to="/cart">
              <button className="cart-btn">Go to Cart 🛒</button>
            </Link>
            <button className="logout-btn" onClick={this.handleLogout}>
              Logout
            </button>
          </div>
        </header>

        <div className="product-grid">
          {products.map((item) => (
            <div key={item.id} className="product-card">
              <div className="img-container">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="product-info">
                <h3>{item.title.slice(0, 22)}...</h3>
                <p className="price">${item.price}</p>
                <button onClick={() => this.handleAddToCart(item)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default HomePage;
