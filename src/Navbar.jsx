import React from "react";

function Navbar({ cartCount, onCartClick }) {
return (
<nav className="bg-white shadow-md sticky top-0 z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
                <h1 className="text-2xl text-purple-800 font-semibold">SHOP MART 🛒</h1>
                
            </div>


            <div className="flex items-center space-x-4">
                <button onClick={onCartClick}
                    className="relative inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none">
                    Cart
                    <span
                        className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-indigo-100 bg-indigo-800 rounded-full">
                        {cartCount}
                    </span>
                </button>
            </div>
        </div>
    </div>
</nav>
);
}
export default Navbar;