import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "../css/stylesignin.css"
import "../css/background.css"
import { Link } from 'react-router-dom';
import Password from "../components/Password"; // adjust path


const Signin = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading("Please wait as we process your request...")
    setError("")
    setSuccess("")

    try {
      const formData = new FormData()
      formData.append("email", email)
      formData.append("password", password)

      const response = await axios.post("https://kbenkamotho.alwaysdata.net/api/signin", formData)
      setLoading("")

      if (response.data.user) {
        setSuccess("Logged in successfully")
        localStorage.setItem("user", JSON.stringify(response.data.user))
        navigate("/")
      } else {
        setError("Invalid email or password")
      }
    } catch (err) {
      setLoading("")
      setError("An error occurred while processing your request")
    }
  }

  return (
    <div className="background-image">
      <div className="overlay">
        <div className="login-card">
          <h1 className="title">Sign In</h1>
          {loading && <p className="loading">{loading}</p>}
          {success && <p className="success">{success}</p>}
          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit} className='login-form'>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            /> <br /> <br />
          
           <Password value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Sign In</button>
          </form>

          <p className="footer-text">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signin