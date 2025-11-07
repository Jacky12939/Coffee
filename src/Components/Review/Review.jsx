
import ReviewSlider from "../ReviewSlider/ReviewSlider";
 const Review = () => {
  return (
    <div className="review_component d-flex align-items-center justify-content-center">
        <div className="review_container d-flex align-items-center">

            <div className="about_content review_content">
                <div className="section_header mb-4">
                    <h2>about <span>us</span></h2>
                </div>
                <h3>we provide quality coffee, and are ready to delivery</h3>
                <p>we are a company that makes and distributes delicious
                    drinks. our main product is mode with a secret recipe and
                    available in stores worldwide
                </p>
                <button className="common_btn">get your coffee</button>
            </div>
            <div className="slider_wrapper">
                <ReviewSlider></ReviewSlider>
            </div>
            
        </div>
    </div>
  )
}

export default Review;
