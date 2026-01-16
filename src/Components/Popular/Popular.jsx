import { CiShoppingCart } from "react-icons/ci";
import { IoStarSharp } from "react-icons/io5";
import{useState} from "react"
import ConfirmCart from "../ConfirmCart/ConfirmCart";

export const Popular = ({addToCart}) => {

    const [openConfirmCart, setOpenConfirmCart] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    const popular = [
        {
            id: 1,
            img: "./src/assets/im1.png",
            title: "espresso",
            price: '80 k',
            rating: '5.5'
        },
        {
            id: 2,
            img: "./src/assets/im2.png",
            title: "vanilla latte",
            price: '60 k',
            rating: '8.5'
        },
        {
            id: 3,
            img: "./src/assets/im3.png",
            title: "hazel nut latte",
            price: '20 k',
            rating: '4.5'
        }
    ]


  return (
    <div className="popular_component ">
        <div className="container">

            <div className="section_header mb-5">
                <h2>Popular <span>now</span></h2>
            </div>

            <div className="popular_container">
                <div className="row gy-5">
                    
                   {
                    popular.map(item =>(
                        <div className="col-xl-4 col-lg-4 col-md-6 " key={item.id}>
                            <div className="popular_content">
                                <div className="popular_image">
                                    <img className="img-fluid images" src={item.img} alt={item?.title} />
                                    <div className="popular_rating">
                                        <button className="d-flex align-items-center justify-content-center gap-1 fs-rem">{item?.rating} <IoStarSharp color="#ff902b"/></button>
                                    </div>
                                </div>

                                <div className=" card_info d-flex align-items-center justify-content-between ">

                                    <h3>{item?.title}</h3>
                                    <span>{item?.price}</span>
                                </div>

                                <div className="d-flex align-items-center justify-content-between">
                                    <div className=" popular_veriant d-flex align-items-center gap-3">
                                        <button>hot</button>
                                        <button>cold</button>
                                    </div>
                                    <button className="common_cart" 
                                        onClick={() =>{
                                            setSelectedItem(item);
                                            setOpenConfirmCart(true);
                                        }
                                        }>
                                        <CiShoppingCart fontSize='1.5rem' color="#fff"/>
                                    </button>

                                    <ConfirmCart 
                                        isOpen={openConfirmCart}
                                        title="Ajouter au panier"
                                        message={`Voulez-vous ajouter "${selectedItem?.title}" au panier ?`}
                                        onCancel={() => setOpenConfirmCart(false)}
                                        onConfirm={() => {
                                            addToCart(selectedItem);
                                            setOpenConfirmCart(false);
                                        }}
                                    />

                                </div>
                            </div>
                        </div>))
                   } 
                </div>
            </div>
        </div>

    </div>
  )
}

export default Popular;
