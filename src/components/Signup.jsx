import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "../css/style.css";
import "../css/background.css";
import Password from "../components/Password"; // adjust path

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading("Signing up...");
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("username", username);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("phone", phone);

      const response = await axios.post("http://warren.alwaysdata.net/api/signup", formData);

      setLoading("");
      setSuccess(response.data.message);

      // Clear inputs
      setUsername("");
      setEmail("");
      setPassword("");
      setPhone("");

      setTimeout(() => setSuccess(""), 5000);

    } catch (err) {
      setLoading("");
      setError("An error occurred while processing your request");
    }
  }

  return (
    <div className="background-image">
      <div className="overlay">
        <div className="login-card">
          <h1 className="title">Sign Up</h1>

          {loading && <p className="loading">{loading}</p>}
          {success && <p className="success">{success}</p>}
          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit} className='login-form'>
            <input
              type="text"
              placeholder='Username'
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder='Email Address'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Password value={password} onChange={(e) => setPassword(e.target.value)} />
            <input
              type="number"
              placeholder='Phone Number'
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            {phone.length > 10 && <span className='text-danger'>Phone number should not exceed 10 digits</span>}
            <button type="submit">Sign Up</button>
          </form>

          <p className="footer-text">
            Already have an account? <Link to='/signin'>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup;