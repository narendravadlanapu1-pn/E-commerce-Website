import React, { Component } from "react";
import "./style.css";
import { Navigate } from "react-router-dom";

class LoginPage extends Component {
  state = {
    username: "",
    password: "",
    message: "",
    redirectToHome: false,
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password } = this.state;

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        this.setState({ message: "✅ Login successful!" });

        setTimeout(() => this.setState({ redirectToHome: true }), 1000);
      } else {
        this.setState({ message: data.message });
      }
    } catch (error) {
      this.setState({ message: "⚠️ Server not reachable!" });
    }
  };

  render() {
    const { username, password, message, redirectToHome } = this.state;

    if (redirectToHome) {
      return <Navigate to="/home" replace />;
    }

    return (
      <div className="container">
        <div className="form-card">
          <h2 className="title">Login</h2>

          {/* Avatar */}
          <div className="avatar">
            <img src="https://res.cloudinary.com/dcrhevbbx/image/upload/v1761188820/34c3332cb8eb6c448bb4544cd7df4bcd_rxyrea.jpg" alt="login-icon" />
          </div>

          <form onSubmit={this.handleSubmit}>
            <div className="input-group">
              <img src="https://img.icons8.com/ios-filled/24/000000/user.png" alt="username" />
              <input
                type="text"
                name="username"
                value={username}
                placeholder="Username"
                onChange={this.handleChange}
                required
              />
            </div>

            <div className="input-group">
              <img src="https://img.icons8.com/ios-filled/24/000000/lock-2.png" alt="password" />
              <input
                type="password"
                name="password"
                value={password}
                placeholder="Password"
                onChange={this.handleChange}
                required
              />
            </div>

            <button type="submit" className="btn">Login</button>
          </form>

          <p className="message">{message}</p>
          <p className="switch">
            Don’t have an account? <a href="/">Register</a>
          </p>
        </div>
      </div>
    );
  }
}

export default LoginPage;
