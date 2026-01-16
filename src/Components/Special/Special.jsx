
import { CiShoppingCart } from "react-icons/ci";
import { IoStarSharp } from "react-icons/io5";
import ConfirmCart from "../ConfirmCart/ConfirmCart";
import { useState } from "react";
 const Special = ({addToCart}) => {
    const [openConfirmCart, setOpenConfirmCart] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    const specials = [
        {
            id: 1,
            img: "./src/assets/im7.png",
            title: "hot milk ",
            description: "hot milk with less sugar",
            price: '80 k',
            rating: '5.5'
        },
        {
            id: 2,
            img: "./src/assets/im11.png",
            title: "sandwitch coffee",
            description: "bread with meat and vegetables",
            price: '60 k',
            rating: '8.5'
        },
        {
            id: 3,
            img: "./src/assets/im8.png",
            title: "coffee ice cream",
            description: "cooffee with ice cream vanilla",
            price: '20 k',
            rating: '4.5'
        },
        {
            id: 4,
            img: "./src/assets/im9.png",
            title: "cappucino",
            description: "hot cappucino",
            price: '80 k',
            rating: '5.5'
        },
        {
            id: 5,
            img: "./src/assets/im12.png",
            title: "moccacino",
            description: "hot moccacino",
            price: '60 k',
            rating: '8.5'
        },
        {
            id: 6,
            img: "./src/assets/im10.png",
            title: "waffle ice cream",
            description: "cooffee with ice cream vanilla",
            price: '20 k',
            rating: '4.5'
        }
    ]

  return (
     <div id="produit" className="special_component ">
            <div className="container">
    
                <div className="section_header mb-5">
                    <h2>Special menu for <span>you</span></h2>
                </div>
    
                <div className="popular_container">
                    <div className="row gy-5">
                        
                       {
                        specials.map(item =>(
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
                                            <p>{item?.description}</p>
                                        </div>
                                        <button className="common_cart" 
                                            onClick={() => {
                                                setSelectedItem(item);
                                                setOpenConfirmCart(true);
                                            }}
                                        >
                                            <CiShoppingCart fontSize='1.5rem' color="#fff"/>
                                        </button>
                                    </div>

                                   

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
                            </div>))
                       } 
                    </div>
                </div>
            </div>
    
        </div>
  )
}

export default Special;
