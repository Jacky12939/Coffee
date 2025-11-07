

import { CiSearch, CiShoppingCart } from "react-icons/ci";
import { FaBarsStaggered } from "react-icons/fa6";
import { Link, NavLink } from "react-router-dom";

 const Desktop = ({isOpen, setIsOpen, cart = []}) => {
  return (
    <div className="d-flex align-items-center gap-5">

      <nav className=" d-none d-lg-flex align-items-center gap-4 navigationbar" >
        <NavLink to= '/' className={({isActive}) => { 
          return  isActive ? 'active' : ''
        }}>home</NavLink>
         <a href="#about" className={({isActive}) => { 
          return  isActive ? 'active' : ''}}>
          about
        </a>
        <a href="#produit" className={({isActive}) => { 
          return  isActive ? 'active' : ''}}>
          Our Product
        </a>
         
      </nav>

      <div className="desktop_right_wrapper d-flex align-items-center gap-4">
        <form action="#" className=" d-none d-lg-block">
            <input type="text" placeholder="Cappuccino" />
            <button> <CiSearch fontSize ='1.5rem' color= "#000000"/> </button>
        </form>

        <div className="position-relative">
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


      <button onClick={() => setIsOpen(!isOpen)} className="d-block d-lg-none"><FaBarsStaggered fontSize ='2rem' color= "#000000"/></button>
    </div>
  )
}

export default Desktop;