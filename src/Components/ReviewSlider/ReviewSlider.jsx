
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
 const ReviewSlider = () => {

    const reviews=[
        {
            id:1,
            name:"jane cooper",
            review:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.",
            image:"./src/assets/im1.png"
        },
        {
            id:2,
            name:"john",
            review:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.",
            image:"./src/assets/im2.png"
        },
        {
            id:3,
            name:"azura",
            review:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.",
            image:"./src/assets/im3.png"
        },
        {
            id:4,
            name:"toto",
            review:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.",
            image:"./src/assets/im4.png"
        },
        {
            id:5,
            name:"joyce",
            review:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.",
            image:"./src/assets/im5.png"
        },
        {
            id:6,
            name:"zara",
            review:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.",
            image:"./src/assets/im6.png"
        },
        {
            id:7,
            name:"tom",
            review:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, quae.",
            image:"./src/assets/im7.png"
        }
    ]

  const settings = {
    dots: true,
    infinite: false,
     autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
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
   <div className="slider-container">
      <Slider {...settings}>
        {reviews?.map((item) => (
            
                <div key={item.id} className="slider_item">
            
                    <div className="review_img">
                        <img src={item?.image} alt={item?.name}/>
                    </div>
                    <div className=" review_info">
                        <h3>{item.name}</h3>
                        <p>{item.review}</p>
                    </div>
            
                </div>
            
        ))}
      </Slider>
    </div>
  )
}


export default ReviewSlider;
