

import { IoMdClose } from "react-icons/io";
import { CiShoppingCart } from "react-icons/ci";

const Cart = ({ cart, removeFromCart, getTotal, setShowCart }) => {
  return (
    <div className="cart_overlay">
      <div className="cart_box">
        <div className="cart_header d-flex justify-content-between align-items-center">
          <h3><CiShoppingCart fontSize ='2.5rem'  color= "#ff902b"/> Panier</h3>
          <button className="btn btn-close" onClick={() => setShowCart(false)}>
            <IoMdClose fontSize ='2rem' color= "#ffffff"/>
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-center mt-4"> Votre panier est vide.</p>
        ) : (
          <>
            <div className="cart_items mt-3">
              {cart.map((item) => (
                <div
                  className="cart_item d-flex justify-content-between align-items-center mb-3 border-bottom pb-2"
                  key={item.id}
                >
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={item.img}
                      alt={item.title}
                      width={50}
                      height={50}
                      style={{ borderRadius: "8px" }}
                    />
                    <div>
                      <h5>{item.title}</h5>
                      <p>
                        {item.price} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Supprimer
                  </button>
                </div>
              ))}
            </div>

            <div className="cart_footer mt-4">
              <h4>Total : {getTotal()} K</h4>
              <button className="btn btn-success w-100 mt-2">
                Procéder au paiement 
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;

