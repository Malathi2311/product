import React from "react";


function ProductCard({ product, onAddToCart, isInCart }) {
    return (
        <div className="bg-white rounded-lg shadow p-4 flex flex-col">
            <div className="h-48 flex items-center justify-center mb-4">
                <img src={product.image} alt={product.title} className="max-h-40 object-contain" />
            </div>
            <h2 className="text-sm font-medium mb-2 line-clamp-2" title={product.title}>{product.title}</h2>
            <p className="mt-2 text-gray-600">{product.priceFormatted}</p>
            <div className="mt-auto">
                <button
                    onClick={() => onAddToCart(product)}
                    className={`w-full px-3 py-2 rounded-md text-sm font-medium ${isInCart ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700 text-white"}`}
                    disabled={isInCart}
                >
                    {isInCart ? "Added" : "Add to Cart"}
                </button>
            </div>
        </div>
    );
}
export default ProductCard;