import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import ProductCard from "./ProductCard";
import CartModal from "./CartModal";
import Toast from "./Toast";

// Convert USD → INR (fixed rate, e.g., 1 USD = ₹83)
const convertToINR = (usd) => Math.round(usd * 83);

// Format number into Indian Rupees
const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(value);

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let mounted = true;
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await fetch("https://dummyjson.com/products?limit=500");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();

        if (mounted && data.products) {
          const normalized = data.products.map((p) => {
            const priceUSD = Number(p.price) || 0;
            const priceINR = convertToINR(priceUSD);
            return {
              ...p,
              price: priceINR,
              priceFormatted: formatPrice(priceINR),
              image: p.image || p.thumbnail || p.images?.[0] || "/placeholder.png",
            };
          });
          setProducts(normalized);
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Unknown error");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchProducts();
    return () => (mounted = false);
  }, []);

  function handleAddToCart(product) {
    const exists = cart.find((p) => p.id === product.id);
    if (exists) {
      setToast("Item already added to the cart");
      setTimeout(() => setToast(""), 3000);
      return;
    }
    setCart((prev) => [...prev, product]); // ✅ No quantity
  }

  function handleRemoveFromCart(productId) {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  }

  function handleCheckout() {
    if (cart.length === 0) {
      setToast("Your cart is empty!");
      setTimeout(() => setToast(""), 3000);
      return;
    }
    setToast("🎉 Purchase successful! Thank you.");
    setCart([]);
    setIsModalOpen(false);
    setTimeout(() => setToast(""), 3000);
  }

  // ✅ Simple subtotal (no quantity, no discount)
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar cartCount={cart.length} onCartClick={() => setIsModalOpen(true)} />

      <Toast message={toast} onClose={() => setToast("")} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Products</h2>
            <p className="text-gray-600">
              Browse and add products to your cart.
            </p>
          </div>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-2 border rounded-md w-full md:w-72"
          />
        </header>

        {loading ? (
          <p className="text-gray-500">Loading products...</p>
        ) : error ? (
          <p className="text-red-600">Error: {error}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                isInCart={cart.some((p) => p.id === product.id)}
              />
            ))}
          </div>
        )}
      </main>

      <CartModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        cartItems={cart}
        onRemove={handleRemoveFromCart}
        total={total}
        formatPrice={formatPrice}
        onCheckout={handleCheckout}
      />

      
    </div>
  );
}

export default App;
