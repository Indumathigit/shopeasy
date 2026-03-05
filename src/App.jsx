import { useRef, useEffect } from "react";
import Navbar from "./components/Navbar";
import CartModal from "./components/CartModal";
import Alert from "./components/Alert";

function App() {

  const cart     = useRef([]);
  const products = useRef([]);

  function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.current.length;
    document.getElementById("modal-count").textContent = cart.current.length;
  }

  function showAlert() {
  document.getElementById("alert-box").style.display = "block";
  setTimeout(closeAlert, 3000);
}

function closeAlert() {
  document.getElementById("alert-box").style.display = "none";
}

  function openCart() {
    renderCartModal();
    document.getElementById("modal-overlay").classList.remove("hidden");
  }

  function closeCart() {
    document.getElementById("modal-overlay").classList.add("hidden");
  }

  function handleAddToCart(product) {
    const alreadyAdded = cart.current.find(item => item.id === product.id);

    if (alreadyAdded) {
      showAlert();
      return;
    }

    cart.current.push(product);
    updateCartCount();

    const btn = document.getElementById(`btn-${product.id}`);
    if (btn) {
  btn.textContent = "✓ Added";
  btn.style.pointerEvents = "none";
  btn.className   = "mt-auto py-2 px-4 rounded-lg text-white font-semibold text-sm bg-gray-400 cursor-not-allowed w-full";
}
  }

  function handleRemoveFromCart(productId) {
    cart.current = cart.current.filter(item => item.id !== productId);

    updateCartCount();
    renderCartModal();

    const btn = document.getElementById(`btn-${productId}`);
    if (btn) {
      btn.textContent = "Add to Cart";
      btn.disabled    = false;
      btn.className   = "mt-auto py-2 px-4 rounded-lg text-white font-semibold text-sm bg-gray-900 hover:bg-gray-700 cursor-pointer w-full";
    }
  }

  function renderCartModal() {
    const cartItemsDiv = document.getElementById("cart-items");
    const modalFooter  = document.getElementById("modal-footer");

    document.getElementById("modal-count").textContent = cart.current.length;

    if (cart.current.length === 0) {
      cartItemsDiv.innerHTML = `
        <div class="text-center py-10 text-gray-400">
          <p class="text-5xl mb-3">🛒</p>
          <p>Your cart is empty!</p>
        </div>
      `;
      modalFooter.innerHTML = "";
      return;
    }

    cartItemsDiv.innerHTML = "";

    cart.current.forEach(item => {
      const row = document.createElement("div");
      row.className = "flex items-center gap-3 border rounded-xl p-3";
      row.innerHTML = `
        <img
          src="${item.image}"
          alt="${item.title}"
          class="w-14 h-14 object-contain bg-gray-50 rounded-lg p-1 shrink-0"
        />
        <div class="flex-1 min-w-0">
          <p class="text-xs text-gray-600 line-clamp-2">${item.title}</p>
          <p class="text-sm font-bold text-pink-500 mt-1">$${item.price}</p>
        </div>
        <button class="text-xs border border-red-400 text-red-400 hover:bg-red-50 px-3 py-1 rounded-lg shrink-0">
          Remove
        </button>
      `;

      row.querySelector("button").addEventListener("click", () => {
        handleRemoveFromCart(item.id);
      });

      cartItemsDiv.appendChild(row);
    });

    const total = cart.current.reduce((sum, item) => sum + item.price, 0);
    modalFooter.innerHTML = `
      <div class="flex justify-between items-center">
        <span class="font-semibold text-gray-600">Total</span>
        <span class="text-xl font-bold text-pink-500">$${total.toFixed(2)}</span>
      </div>
    `;
  }

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        products.current = data;

        document.getElementById("loading-msg")?.remove();

        const grid = document.getElementById("product-grid");

        data.forEach(product => {
          const card = document.createElement("div");
          card.className = "bg-white rounded-xl shadow p-4 flex flex-col gap-3";
          card.innerHTML = `
            <div class="h-48 flex items-center justify-center bg-gray-50 rounded-lg p-3">
              <img src="${product.image}" alt="${product.title}" class="max-h-full max-w-full object-contain" />
            </div>
            <p class="text-sm text-gray-700 line-clamp-2 min-h-[40px]">${product.title}</p>
            <p class="text-lg font-bold text-pink-500">$${product.price}</p>
            <p class="text-xs text-gray-400">⭐ ${product.rating.rate} (${product.rating.count} reviews)</p>
            <button
              id="btn-${product.id}"
              class="mt-auto py-2 px-4 rounded-lg text-white font-semibold text-sm bg-gray-900 hover:bg-gray-700 cursor-pointer w-full"
            >
              Add to Cart
            </button>
          `;

          card.addEventListener("click", () => {
  handleAddToCart(product);
});

          grid.appendChild(card);
        });
      })
      .catch(() => {
        const msg = document.getElementById("loading-msg");
        if (msg) msg.textContent = "Failed to load products. Please refresh.";
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar onCartClick={openCart} />
      <Alert onClose={closeAlert} />
      <CartModal onClose={closeCart} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          All Products
        </h2>

        <p id="loading-msg" className="text-center text-gray-500 text-lg">
          Loading products...
        </p>

        <div
          id="product-grid"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        ></div>
      </main>

    </div>
  );
}

export default App;