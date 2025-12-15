import "./CartItem.css";

function CartItem({ item, removeFromCart, updateQuantity }) {
  const handleDecrease = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-image-wrapper">
        <img src={item.image} className="cart-item-image" />
      </div>

      <div className="cart-item-info">
        <p className="cart-item-price">${item.price.toFixed(2)}</p>
        <h4 className="cart-item-title">{item.title}</h4>

        <div className="cart-item-controls">
          <div className="quantity-controls">
            <button className="quantity-btn decrease" onClick={handleDecrease}>
              −
            </button>
            <span className="quantity-value">{item.quantity}</span>
            <button className="quantity-btn increase" onClick={handleIncrease}>
              +
            </button>
          </div>

          <button className="delete-btn" onClick={handleRemove}>
            Delete
          </button>
        </div>

        <div className="cart-item-total">
          Total: <span>${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
