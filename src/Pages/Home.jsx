import About from "../Components/About/About";
import Banner from "../Components/Banner/Banner";
import Cart from "../Components/Cart/Cart";
import Delivery from "../Components/Delivery/Delivery";
import Popular from "../Components/Popular/Popular";
import Review from "../Components/Review/Review";
import Special from "../Components/Special/Special";
import Navbar from "../Components/Navbar/Navbar";
import { useState } from "react";


const Home = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);

      if (exists) {
        return prevCart.map((item) => 
          item.id === product.id ? {...item, quantity: (item.quantity || 1) + 1} : item);
      } else {
        return [...prevCart, {...product, quantity: 1}];
      }
    });
  };

  return (
    <div>
      <div>
        <Navbar cart={cart} setCart={setCart}></Navbar>
      </div>

      <div>
        <Banner></Banner>


        <Popular></Popular>


        <Delivery></Delivery> 


        <About ></About>


        <Special addToCart = {addToCart}/>


        <Cart cart={cart} />
        

        <Review></Review>

      </div>
    </div>
  )
}

export default Home;
