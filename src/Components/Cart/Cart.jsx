

const Cart = ({ cart }) => {
  return (
    <div className="container mt-5">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        cart.map((item) => (
          <div key={item.id}>
            <h4>{item.title}</h4>
            <p>{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;
