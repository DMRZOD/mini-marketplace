import CartItem from "./CartItem";
import "./CartList.css";

function CartList({ cart, removeFromCart, updateQuantity }) {
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="cart">
      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Cart is Empty!</p>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
              />
            ))}
          </div>
          <div className="cart-summary">
            <div className="cart-total-items">
              Products: <span>{totalItems}</span>
            </div>
            <div className="cart-total-amount">
              Total Amount: <span>${totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartList;
