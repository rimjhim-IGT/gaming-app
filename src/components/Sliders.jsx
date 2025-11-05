import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Sliders = () => {
 const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 2000,

    initialSlide: 0,
     responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <div className="slider-container text-white w-full px-6 max-md:overflow-hidden" data-aos="fade-right"
     data-aos-offset="200"
     data-aos-easing="ease-in-sine">
      <Slider {...settings} className="md:ps-52 md:-me-40" >
        {[1, 2, 3, 4, 5].map((num) => (
          <div key={num} className="px-2" >
            <img
              src={`/images/img${num}.png`}
              alt={`slider-image-${num}`}
              className="h-[404px]  w-full object-cover rounded-2xl"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Sliders;
