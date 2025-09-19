import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8000/login", { email, password })
  .then((result) => {
    console.log(result);
    if (result.data.message === "Success") {
      navigate("/home");
    } else {
      alert(result.data.message);
    }
  })
  .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="email">Enter Email</label>
          <input
            type="email"
            id="email"
            placeholder="Your Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">Enter Password</label>
          <input
            type="password"
            id="password"
            placeholder="Your Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn">Login</button>
      </form>
      <p className="login-text">
        Already have an account?  
        <Link to="/login" className="login-btn">Login</Link>
      </p>
    </div>
  );
}

export default Login;