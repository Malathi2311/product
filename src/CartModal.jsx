import React from "react";

function CartModal({ isOpen, onClose, cartItems, onRemove, total, formatPrice, onCheckout }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
      <div className="fixed inset-0 bg-black opacity-40" onClick={onClose}></div>
      <div className="relative bg-white rounded-lg shadow-xl max-w-3xl w-full z-10 p-6 overflow-auto max-h-[80vh]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">
            Your Cart ({cartItems.length})
          </h3>
          <button onClick={onClose} className="px-3 py-1 rounded-md bg-gray-200">
            Close
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 border rounded p-3"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-contain"
                  />
                  <div className="flex-1">
                    <h4 className="text-sm font-medium line-clamp-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="px-3 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total only */}
            <div className="mt-6 border-t pt-4">
              <p className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </p>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={onCheckout}
                className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartModal;
