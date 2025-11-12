
import { Link } from "react-router-dom";
import Desktop from "../../Components/Desktop/Desktop";
import Mobile from "../../Components/Mobile/Mobile";
import { useState } from "react";

const Navbar = ({cart, setCart, setShowCart}) => {

    const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="header_component d-flex align-items-center justify-content-between">
        <div className="container">
            <div className="header_container d-flex align-items-center justify-content-between">

                <div className="logo_wrapper ">
                    <Link to ='/'><img className="logo" src="./src/assets/logo.png" alt="logo" /></Link>
                </div>

                <div className="header_right">
                    <Desktop isOpen = {isOpen} setIsOpen={setIsOpen} cart = {cart} setCart={setCart} setShowCart={setShowCart}/> 

                    <Mobile isOpen = {isOpen} setIsOpen={setIsOpen} cart = {cart} setCart={setCart} setShowCart={setShowCart}/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar;
