function Navbar({ onCartClick }) {
  return (
    <nav className="text-white px-6 py-4 flex justify-between items-center sticky top-0 z-10"
      style={{ backgroundColor: "#4db6ac" }}
    >

      <h1 className="text-xl font-bold text-white">🛍️ ShopEasy</h1>

      <button
        onClick={onCartClick}
        className="text-white px-4 py-2 rounded-lg font-semibold"
        style={{ backgroundColor: "#00897b" }}
      >
        🛒 Cart (<span id="cart-count">0</span>)
      </button>

    </nav>
  );
}

export default Navbar;