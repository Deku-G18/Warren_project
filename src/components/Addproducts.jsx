import React, { useState } from 'react'
import Loader from './Loader'
import axios from 'axios'
// import '../css/style.css'
import '../css/stylesignin.css'
const Addproducts = () => {

  const [product_name, setProductName] = useState("")
  const [product_description, setProductDescription] = useState("")
  const [product_cost, setProductPrice] = useState("")
  const [product_photo, setProductPhoto] = useState("")
  const[ product_category, setProductCategory] = useState("")

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)

    try {
      const formData = new FormData()

      formData.append("product_name", product_name)
      formData.append("product_description", product_description)
      formData.append("product_cost", product_cost)
      formData.append("product_image", product_photo)
      formData.append("product_category", product_category)

      const response = await axios.post("https://warren.alwaysdata.net/api/add_product", formData)

      setLoading(false)

      setSuccess(response.data.message)

      setProductName("")
      setProductDescription("")
      setProductPrice("")
      setProductPhoto("")
      setProductCategory("")

      

      setTimeout(() => {
        setSuccess("");
      }, 5000);

    }

    catch(error) {
      setLoading(false)
      setError(error.message)

    }
  }
  return (
    <div className="background-image">
      <div className="overlay">
       <div className="login-card">
         <div className='row justify-content-center mt-4'>
       <h1 className='title'>Welcome to add product</h1>
        <h5 className='text-success'>{success}</h5>
        <h3 className="text-danger">{error}</h3>
        {loading && <Loader />}

        <form onSubmit={handleSubmit} className='login-form'>

          

          <input type="text" placeholder='Enter product name' 
          className='form-control'
          value={product_name}
          onChange={(e) => setProductName(e.target.value)}
          required /> <br />

          <input type="text"
          placeholder='Enter product Category'
          className='form-control'
          value={product_category}
          onChange={(e) => setProductCategory(e.target.value)} /> <br />


          <input type="text"
          placeholder='Enter product description'
          className='form-control'
          value={product_description}
          onChange={(e) => setProductDescription(e.target.value)}
          required/> <br />

          <input type="number" 
          placeholder='Enter the price of the product'
          className='form-control'
          value={product_cost}
          onChange={(e) => setProductPrice(e.target.value)}
          required/> <br />


          <label className='text primary'>Choose photo</label>
          <input type="file"
          className='form-control'
          
          onChange={(e) => setProductPhoto(e.target.files[0])}
          required
          accept='image/*' /> <br />

          <input type="submit" 
          value='Add product'
          className='btn btn-outline-danger'/>
        </form>
    </div>
       </div>
      </div>
    </div>
  )
}

export default Addproducts;
