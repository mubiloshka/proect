import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  UserIcon,
  HeartIcon,
  ShoppingBagIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5 (2).png";
import img6 from "../assets/img6.png";

const PRODUCTS = [
  { id: 1, title: "Scala Classic Leather", description: "Timeless leather handbag.", price: 420, category: "Classic", image: img1 },
  { id: 2, title: "Scala Soft Tote", description: "Elegant everyday tote.", price: 380, category: "Casual", image: img2 },
  { id: 3, title: "Scala Mini Elegance", description: "Compact evening bag.", price: 290, category: "Evening", image: img3 },
  { id: 4, title: "Scala Travel Grand", description: "Spacious travel bag.", price: 510, category: "Travel", image: img4 },
  { id: 5, title: "Scala Urban Crossbody", description: "Minimal urban bag.", price: 260, category: "Casual", image: img5 },
  { id: 6, title: "Scala Evening Silk", description: "Luxurious evening bag.", price: 330, category: "Evening", image: img6 },
  { id: 7, title: "Scala Structured Tote", description: "Architectural tote.", price: 450, category: "Classic", image: img1 },
  { id: 8, title: "Scala Mini Soft", description: "Soft mini bag.", price: 240, category: "Mini", image: img2 },
  { id: 9, title: "Scala Weekend Travel", description: "Weekend travel bag.", price: 560, category: "Travel", image: img3 }
];

const CATEGORIES = ["All", "Classic", "Casual", "Travel", "Evening", "Mini"];

const Market = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(600);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    const found = cart.find((i) => i.id === product.id);
    if (found) {
      setCart(cart.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((i) => i.id !== id));
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // ПРОСТАЯ ФИЛЬТРАЦИЯ прямо в рендере
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchCategory = category === "All" || p.category === category;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchPrice = p.price <= maxPrice;
    return matchCategory && matchSearch && matchPrice;
  });

  return (
    <div className="min-h-screen bg-neutral-50 text-gray-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b">
        <div className="relative flex items-center justify-center h-20">
          <div className="absolute left-6 text-xs text-gray-500">RU – EN</div>
          <h1 className="text-3xl tracking-[0.35em] font-serif bg-gradient-to-r from-rose-500 to-fuchsia-500 bg-clip-text text-transparent">SCÀLA</h1>
          <div className="absolute right-6 flex gap-6 items-center">
            <MagnifyingGlassIcon className="h-5 w-5 hover:text-rose-500 transition" />
            <UserIcon className="h-5 w-5 hover:text-rose-500 transition" />
            <HeartIcon className="h-5 w-5 hover:text-rose-500 transition" />
            <button onClick={() => setIsCartOpen(true)} className="relative">
              <ShoppingBagIcon className="h-6 w-6 hover:text-rose-500 transition" />
              {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] px-1.5 rounded-full">{cart.length}</span>}
            </button>
          </div>
        </div>
      </header>

      <div className="flex px-14 py-14 gap-16">
        {/* SIDEBAR */}
        <aside className="w-72">
          <input type="text" placeholder="Search bags" value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full border-b bg-transparent py-2 text-sm mb-10 focus:outline-none" />

          <h3 className="mb-4 uppercase text-sm tracking-wider font-medium">Categories</h3>
          <ul className="space-y-2 mb-10">
            {CATEGORIES.map((cat) => (
              <li key={cat} onClick={() => setCategory(cat)} className={`cursor-pointer transition ${category === cat ? "text-rose-500 font-medium" : "text-gray-500 hover:text-rose-500"}`}>
                {cat}
              </li>
            ))}
          </ul>

          <h3 className="mb-4 uppercase text-sm tracking-wider font-medium">Price up to</h3>
          <input type="range" min="200" max="600" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full accent-rose-500" />
          <p className="mt-2 text-sm text-gray-600">{maxPrice} $</p>
        </aside>

        {/* PRODUCTS */}
        <main className="flex-1 grid grid-cols-3 gap-14">
          {filteredProducts.map((product) => (
            <div key={product.id} onClick={() => setSelectedProduct(product)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white shadow-xl shadow-rose-100/40 hover:shadow-rose-300/50 transition-all duration-700 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img src={product.image} alt={product.title} className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
                <button className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white text-xs px-8 py-3 rounded-full tracking-widest shadow-lg hover:scale-105">
                  VIEW
                </button>
              </div>
              <div className="p-5">
                <p className="font-medium">{product.title}</p>
                <p className="text-sm text-gray-500 mt-1">{product.description}</p>
                <p className="mt-3 font-semibold text-rose-500">{product.price} $</p>
              </div>
            </div>
          ))}
        </main>
      </div>

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-[900px] overflow-hidden flex relative">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4">
              <XMarkIcon className="h-6 w-6" />
            </button>
            <img src={selectedProduct.image} className="w-1/2 object-cover" />
            <div className="p-10 w-1/2">
              <h2 className="text-2xl mb-4">{selectedProduct.title}</h2>
              <p className="text-gray-600 mb-6">{selectedProduct.description}</p>
              <p className="text-xl mb-8 text-rose-500">{selectedProduct.price} $</p>
              <button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
                className="bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white px-10 py-3 rounded-full tracking-widest shadow-lg hover:scale-105 transition">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur flex justify-end z-50">
          <div className="bg-white w-[420px] h-full p-6">
            <div className="flex justify-between mb-6">
              <h2 className="text-xl">Your Bag</h2>
              <button onClick={() => setIsCartOpen(false)}><XMarkIcon className="h-6 w-6" /></button>
            </div>
            {cart.length === 0 && <p className="text-sm text-gray-500">Cart is empty</p>}
            {cart.map((item) => (
              <div key={item.id} className="flex gap-4 mb-4">
                <img src={item.image} className="w-20 h-24 object-cover rounded-lg" />
                <div className="flex-1">
                  <p className="text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.qty} × {item.price} $</p>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-xs text-gray-400 hover:text-rose-500">✕</button>
              </div>
            ))}
            {cart.length > 0 && (
              <>
                <div className="border-t pt-4 mt-6 flex justify-between">
                  <span>Total</span>
                  <span className="font-medium">{total} $</span>
                </div>
                <button className="mt-6 w-full bg-gradient-to-r from-rose-500 to-fuchsia-500 text-white py-3 rounded-full tracking-widest shadow-lg hover:scale-105 transition">
                  CHECKOUT
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Market;
