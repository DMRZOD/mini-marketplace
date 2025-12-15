import "./App.css";
import { useState, useEffect } from "react";
import CartList from "./components/CartList";
import { loadProducts } from "./js/productsLoader";
import { ShoppingCart } from "lucide-react";

const initializeCart = () => {
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    try {
      const parsedCart = JSON.parse(savedCart);
      if (Array.isArray(parsedCart)) {
        return parsedCart;
      }
    } catch (e) {
      console.error("Error when parsing card from localStorage:", e);
    }
  }
  return [];
};

const App = () => {
  const [cart, setCart] = useState(initializeCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    const quantity = Number(newQuantity);

    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: quantity } : item
      )
    );
  };

  const scrollToCart = () => {
    const cartSection = document.getElementById("cart-section");
    if (cartSection) {
      cartSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const container = document.getElementById("products-container");
    if (container) {
      container.classList.add("centered-message");
      loadProducts(container, addToCart);
    }
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <img src="/click.svg" alt="Logo" />
        <h1>Click Market</h1>
      </header>
      <main className="app-main">
        <section className="products-section">
          <h2>Products</h2>
          <div id="products-container" className="products-container">
            <p className="loading">Loading Products...</p>
          </div>
        </section>
        <section id="cart-section" className="cart-section">
          <h2>Cart</h2>
          <CartList
            cart={cart}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />
        </section>
      </main>
      <button
        className="scroll-to-cart-btn"
        onClick={scrollToCart}
      >
        <ShoppingCart />
        <span className="cart-badge">
          {cart.reduce((sum, item) => sum + item.quantity, 0)}
        </span>
      </button>
    </div>
  );
};

export default App;
