import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate= useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8000/register", { name,email,password}) // 👈 connect to backend
      .then((result) => {console.log(result)
      navigate('/home')
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="name">Enter Name</label>
          <input
            type="text"
            id="name"
            placeholder="Your Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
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
        <button type="submit" className="btn">Register</button>
      </form>
      <p className="login-text">
        Already have an account?  
        <Link to="/login" className="login-btn">Login</Link>
      </p>
    </div>
  );
}

export default Signup;