A simple **React + Tailwind** shopping cart app that shows products, converts prices to **INR**, supports search, cart modal, discount logic, and checkout.

---

## 🚀 Features

* Fetches 100+ products from **DummyJSON API**
* Converts USD → **INR (₹)** with formatting
* Search products by name
* Add to cart, update quantity, remove items
* Cart modal with subtotal, discount (10% if > ₹1000), and total
* Checkout clears the cart
* Responsive UI with Tailwind

---

## 🛠️ Tech Stack

* ReactJS
* Tailwind CSS
* JavaScript (ES6+)
* DummyJSON API

---

## ⚙️ Installation

```bash
git clone https://github.com/your-username/desicart.git
cd desicart
npm install
npm run dev
```

Open `http://localhost:5173/` in browser.

---

## 📂 Structure

```
src/
├─ components/
│  ├─ Navbar.jsx
│  ├─ ProductCard.jsx
│  ├─ CartModal.jsx
│  └─ Toast.jsx
├─ App.jsx
├─ main.jsx
└─ index.css
```

---

## 📌 Future Enhancements

* LocalStorage cart persistence
* Categories filter
* Live USD→INR conversion
* Payment gateway integration

---

## 👨‍💻 Author

Built with ❤️ in React & Tailwind.
