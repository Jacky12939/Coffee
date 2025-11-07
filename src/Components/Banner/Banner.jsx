
import { Link } from "react-router";
import { CiShoppingCart } from "react-icons/ci";
 const Banner = () => {
  return (
    <div id="banner" className="banner_component d-flex align-items-center justify-content-center">
        <div className="container">
            <div className="row">
                <div className="col-xl-6 col-lg-6 col-md-12 mb-lg-0">
                    <div className="banner_content">
                        <h2>Enjoy your <span>coffee</span> before your activity</h2>
                        <p>Boost your productivity anq build your mood whith a glass of coffee in the morning</p>

                        <div className="btn_box">
                            <button><Link className ="common_btn">order now <CiShoppingCart fontSize ='1.5rem'/></Link></button>
                            <button><Link className ="tranparent_btn">more menu </Link></button>
                        </div>
                    </div>
                </div>

                <div className="col-xl-6 col-lg-6 col-md-12 ">
                    <div className="banner_img">
                        <img src="./src/assets/im4.png" alt="banner" />
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Banner;
