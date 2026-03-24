import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Loader from './Loader'
import { useNavigate } from 'react-router-dom'
import '../css/button.css'
import '../css/stylesignin.css'
import '../css/card.css'
import Footer from './Footer.jsx'
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Carousel from "./Mycarousel.jsx";

import Caucasian from "../assets/Caucasian.jpg";
import malinois from "../assets/malinois.jpg";
import dog from "../assets/dog.jpg";

const slides = [
  { image: Caucasian, title: "Caucasian Shepherd"},
  { image: malinois, title: "Malinois"},
  { image: dog, title: "German Shepherd"},
];


const Getproducts = () => {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const navigate = useNavigate()

  // below we specify the image base url

  const img_url = 'https://warren.alwaysdata.net/static/images/'

  // create a function that will help you fwtch the products from the api

  const fetchProducts = async () => {
    try {
      setLoading(true)
      // interacting with your endpoint to fetch the products

      const response = await axios.get("https://warren.alwaysdata.net/api/get_products")
      setProducts(response.data)
      // set loading to false
      setLoading(false)

    }
  

  catch (error) {
    setLoading(false)
    setError(error.message)

  }
  }

  useEffect(() => {
    fetchProducts()
  },[])


// console.log(products)



  return (
    <div className='row'>
       <Carousel slides={slides} />
    <div className="col-md-12 text-success cool">
      <h3 className='bg-dark text-center'>available German Shepherds</h3>
    </div>
      {loading && <Loader />}
      <h4 className="text-danger">{error}</h4>
      {/* map the products fetched from the api to the user interphase */}

      {products.map((product) => (
        <div className="col-md-3 justify-content-center mt-4">
        <div className="card shadow">
          <div className="card">
            <div className="card-info">
              <img src= {img_url + product.product_image}
           alt=""
            className='product_img' />

          <div className="card-body text-center">
            <h5 className="text-primary">{product.product_name}</h5>
            <p className="text-light">{product.product_description.slice(0, 70)}...</p>
            <h4 className="text-warning">Kes {product.product_cost}</h4>


            <button className="pushable" 
             onClick={() => navigate("/Makepayment", {state :{product}})}>
        <span className="shadow" />
        <span className="edge" />
        <span className="front"> Purchase Now </span>
      </button>
            </div>
          </div>
          </div>
        </div>
        
      </div>
       ) )} 
      <Footer />
    </div>
  )
}

export default Getproducts;
