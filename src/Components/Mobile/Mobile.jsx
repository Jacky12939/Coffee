
import { CiSearch, CiShoppingCart } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { Link, NavLink } from "react-router-dom";


const Mobile = ({isOpen, setIsOpen}) => {



  return (
    <div className = {`mobile_navigationbar d-flex flex-column align-items-center row-gap-4 ${isOpen ? 'show' : ''}`}>

      <button onClick={() => setIsOpen(!isOpen)} className="d-block d-lg-none"><IoMdClose fontSize ='2rem' color= "#ffffff"/></button>
        
      <nav className=" d-flex d-lg-none flex-column align-items-center gap-4 navigationbar" >
        <a href="#banner" className={({isActive}) => { 
          return  isActive ? 'active' : ''}}>
          home
        </a>
         <a href="#about" className={({isActive}) => { 
          return  isActive ? 'active' : ''}}>
          about
        </a>
        <a href="#produit" className={({isActive}) => { 
          return  isActive ? 'active' : ''}}>
          Our Product
        </a>
         
      </nav>

      <div className="desktop_right_wrapper d-flex flex-column align-items-center gap-4">
        <form action="#" className=" d-block d-lg-none">
            <input type="text" placeholder="Cappuccino" />
            <button> <CiSearch fontSize ='1.5rem' color= "#000000"/> </button>
        </form>

        <button> <Link className="cart_icon"><CiShoppingCart fontSize ='2rem' color= "#000000"/></Link></button>
      </div>
    </div>
  )
}


export default Mobile;
