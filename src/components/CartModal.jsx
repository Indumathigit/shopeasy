function CartModal({ onClose }) {
  return (
    <div
      id="modal-overlay"
      onClick={onClose}
      className="hidden fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] flex flex-col"
      >

        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-lg font-bold">
            🛒 Your Cart (<span id="modal-count">0</span> items)
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">
            ✕
          </button>
        </div>

        {/* Cart items injected here by DOM */}
        <div id="cart-items" className="overflow-y-auto p-4 flex flex-col gap-3 flex-1">
        </div>

        {/* Total injected here by DOM */}
        <div id="modal-footer" className="border-t p-4 bg-gray-50 rounded-b-2xl">
        </div>

      </div>
    </div>
  );
}

export default CartModal;