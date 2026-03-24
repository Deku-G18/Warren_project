// src/components/Carousel.jsx
import React from "react";
import Slider from "react-slick";
import "../css/carousel.css"; // custom styles
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const Carousel = ({ slides }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
  };

  return (
    <div className="carousel-container">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="carousel-slide">
            <img src={slide.image} alt={slide.title} />
            <div className="carousel-caption">
              <h3>{slide.title}</h3>
              {/* <p>{slide.subtitle}</p> */}
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;