export async function loadProducts(container, onAddToCart) {
  try {
    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok) {
      throw new Error("Error loading products");
    }

    const products = await response.json();

    container.innerHTML = "";

    container.classList.remove("centered-message");

    products.forEach((product) => {
      const productCard = createProductCard(product, onAddToCart);
      container.appendChild(productCard);
    });
  } catch (error) {
    console.error("Error loading products:", error);
    container.classList.add("centered-message");
    container.innerHTML = `
      <div class="error-message">
        <p>Error loading products. Please reload page!</p>
      </div>
    `;
  }
}

function createProductCard(product, onAddToCart) {
  const card = document.createElement("div");
  card.className = "product-card";

  card.innerHTML = `
    <div class="product-image-wrapper">
      <img src="${product.image}" class="product-image" />
    </div>
    <div class="product-info">
      <p class="product-price">${product.price.toFixed(2)} $</p> 
      <h3 class="product-title">${product.title}</h3>
      <button class="add-to-cart-btn" data-product-id="${product.id}">
        Add to cart
      </button>
    </div>
  `;

  const button = card.querySelector(".add-to-cart-btn");

  button.addEventListener("click", () => {
    onAddToCart(product);
  });

  return card;
}
