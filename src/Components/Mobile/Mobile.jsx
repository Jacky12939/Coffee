
import { CiSearch, CiShoppingCart } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { Link, } from "react-router-dom";


const Mobile = ({isOpen, setIsOpen, cart = [], setShowCart }) => {



  return (
    <div className = {`mobile_navigationbar d-flex flex-column align-items-center row-gap-4 ${isOpen ? 'show' : ''}`}>

      <button onClick={() => setIsOpen(!isOpen)} className="d-block d-lg-none"><IoMdClose fontSize ='2rem' color= "#ffffff"/></button>
        
      <nav className=" d-flex d-lg-none flex-column align-items-center gap-4 navigationbar" >
        <a href="#banner" >
          home
        </a>
         <a href="#about" >
          about
        </a>
        <a href="#produit" >
          Our Product
        </a>
         
      </nav>

      <div className="desktop_right_wrapper d-flex flex-column align-items-center gap-4">
        <form action="#" className=" d-block d-lg-none">
            <input type="text" placeholder="Cappuccino" />
            <button> <CiSearch fontSize ='1.5rem' color= "#000000"/> </button>
        </form>

        <div className="position-relative" onClick={() => setShowCart(true)}>
          <Link className=" cart-icon">
            <CiShoppingCart fontSize ='2rem' color= "#000000"/>
          </Link>
          {
            cart.length > 0 &&(
              <span className="cart_count position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{cart.length}</span>
            )
          }
        </div>
      </div>
    </div>
  )
}


export default Mobile;
