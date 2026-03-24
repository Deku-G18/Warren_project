import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signin1 = () => {
    const [email, setEmail] =useState("")
    const [password, setPassword] = useState("")

    const [loading, setLoading] =useState("")
    const [success, setSuccess] =useState("")
    const [error,SetError] =useState("")

    const navigate = useNavigate()
    const handleSubmit =async (e) => {
        e.preventDefault()

        setLoading("Wait as we process your request...")
    

    try {
        const formdata = new FormData()

        formdata.append("email",email)
        formdata.append("password", password)

        const response = await axios.post("https://kbenkamotho.alwaysdata.net/api/signin", formdata)

        setLoading("")

        if(response.data.user) {
            setSuccess("Logged in sucessfully")
            navigate("/")
        } else {
            SetError("Invalid email or passord")
        }

    }

    catch(error) {
        setLoading("")
        SetError("Ooops something went wrong")
    }
    }
  return (
    <div className='row justify-content-center mt-4'>
        <div className="col-md-6 card shadow p-4">
            <h1>Sign in</h1>
            <h5 className='text-primary'>{loading}</h5>
            <h5 className='text-success'>{success}</h5>
            <h3 className="text-danger">{error}</h3>

            <form onSubmit={handleSubmit}>
                <input type="email"
                placeholder='Enter your email'
                className='form-control' 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required/> <br />

                <input type="password"
                placeholder='Enter your password'
                className='form-control'
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                required/> <br />

                <input type="submit"
                value="Sign in"
                className='btn btn-outline-primary' /> <br />
            </form>
        </div>
      
    </div>
  )
}

export default Signin1
