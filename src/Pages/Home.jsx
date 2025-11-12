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
  const [showCart, setShowCart] = useState(false);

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

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

   const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.price);
      return total + price * (item.quantity || 1);
    }, 0);
  };

  return (
    <div>
      <div>
        <Navbar cart={cart} setCart={setCart} setShowCart={setShowCart}></Navbar>
      </div>

      <div>
        <Banner></Banner>


        <Popular cart={cart}  addToCart = {addToCart}/>


        <Delivery></Delivery> 


        <About ></About>


        <Special cart={cart} addToCart = {addToCart}/>


        {showCart && (
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            getTotal={getTotal}
            setShowCart={setShowCart}
          />
        )}
        

        <Review></Review>

      </div>
    </div>
  )
}

export default Home;
