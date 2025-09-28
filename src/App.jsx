import React, { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import Sidebar from "./Sidebar";
import Gallery from "./Gallery";
import Cart from "./Cart";
import "./style.css";

const categories = ["People", "Premium", "Pets", "Food", "Landmarks", "Cities", "Nature"];
const prices = ["Lower than $20", "$20 - $100", "$100 - $200", "More than $200"];
const allItems = [
  { title: "Red Bench", category: "People", price: 3.89, img: "images/Rectangle 2.png", bestSeller: true },
  { title: "Egg Balloon", category: "Food", price: 93.89, img: "images/Group 4.png" },
  { title: "Egg Balloon", category: "Food", price: 93.89, img: "images/Group 4.png" },
  { title: "Man", category: "People", price: 100, img: "images/Rectangle 2.4.png" },
  { title: "Architecture", category: "Landmarks", price: 101, img: "images/Rectangle 2.5.png" },
  { title: "Architecture", category: "Landmarks", price: 101, img: "images/Rectangle 2.5.png" }
];

function App() {
  const [activeCats, setActiveCats] = useState(["People", "Pets", "Food", "Landmarks"]);
  const [activePrices, setActivePrices] = useState([]);
  const [sort, setSort] = useState("none");
  const [page, setPage] = useState(1);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Beginner style: inline handlers, no useMemo, verbose, less idiomatic
  function toggleCategory(cat) {
    let arr = [...activeCats];
    if (arr.includes(cat)) {
      arr = arr.filter(c => c !== cat);
    } else {
      arr.push(cat);
    }
    setActiveCats(arr);
  }

  function togglePrice(price) {
    let arr = [...activePrices];
    if (arr.includes(price)) {
      arr = arr.filter(p => p !== price);
    } else {
      arr.push(price);
    }
    setActivePrices(arr);
  }

  // Filtering without useMemo
  let filteredItems = [];
  for (let i = 0; i < allItems.length; i++) {
    let item = allItems[i];
    let catOk = activeCats.length === 0 || activeCats.includes(item.category);
    let priceOk = true;
    if (activePrices.length > 0) {
      priceOk = false;
      for (let j = 0; j < activePrices.length; j++) {
        let range = activePrices[j];
        if (range.includes("Lower") && item.price < 20) priceOk = true;
        if (range.includes("More") && item.price > 200) priceOk = true;
        let m = range.match(/\$(\d+)\s*-\s*\$(\d+)/);
        if (m) {
          let min = Number(m[1]);
          let max = Number(m[2]);
          if (item.price >= min && item.price <= max) priceOk = true;
        }
      }
    }
    if (catOk && priceOk) filteredItems.push(item);
  }


  // Sorting without useMemo
  let sortedItems = [...filteredItems];
  if (sort === "price-asc") {
    sortedItems.sort(function(a, b) { return a.price - b.price; });
  } else if (sort === "price-desc") {
    sortedItems.sort(function(a, b) { return b.price - a.price; });
  } else if (sort === "newest") {
    sortedItems.reverse();
  }

  let perPage = 6;
  let totalPages = Math.max(1, Math.ceil(sortedItems.length / perPage));
  let paginatedItems = sortedItems.slice((page - 1) * perPage, page * perPage);

  // Beginner style: verbose handlers
  function addToCart(item) {
    let arr = [...cart];
    arr.push(item);
    setCart(arr);
  }

  function removeFromCart(index) {
    let arr = [];
    for (let i = 0; i < cart.length; i++) {
      if (i !== index) arr.push(cart[i]);
    }
    setCart(arr);
  }

  function clearCart() {
    setCart([]);
  }

  // Console log in render
  console.log("Cart open state:", cartOpen);

  return (
    <div className="app">
      <Header cartCount={cart.length} onCartOpen={setCartOpen} />
      <Hero onAdd={function() { addToCart(allItems[0]); }} />
      <div className="main-content">
        <Sidebar
          categories={categories}
          activeCats={activeCats}
          toggleCategory={toggleCategory}
          prices={prices}
          activePrices={activePrices}
          togglePrice={togglePrice}
        />
        <Gallery
          items={paginatedItems}
          page={page}
          totalPages={totalPages}
          setPage={setPage}
          sort={sort}
          setSort={setSort}
          onAdd={addToCart}
        />
      </div>
      {cartOpen ? (
        <Cart
          cart={cart}
          onRemove={removeFromCart}
          onClear={clearCart}
          onClose={function() { setCartOpen(false); }}
        />
      ) : null}
    </div>
  );
}

export default App;