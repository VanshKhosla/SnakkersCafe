import React, { useMemo, useState, useEffect } from "react";

const GOLD_GRADIENT = {
  background: "linear-gradient(90deg, #b8860b, #ffd700, #b8860b)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: "bold"
};

const GOLD_SOFT = { color: "#ffd700" };

function getItemType(category) {
  if (category.toLowerCase().includes("non")) return "nonveg";
  return "veg";
}

export default function RestaurantMenu() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("/data/All.json")
      .then((res) => res.json())
      .then((data) => {
        setMenuItems(data.items || []);
        // Ensure "All" is present if not in JSON categories
        const cats = data.categories || [];
        if (!cats.includes("All")) cats.unshift("All");
        setCategories(cats);
      })
      .catch((err) => console.error("Failed to load menu data:", err));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return menuItems.filter((it) => {
      if (category !== "All" && it.category !== category) return false;

      if (
        q &&
        !(it.name.toLowerCase().includes(q) ||
          it.description?.toLowerCase().includes(q))
      )
        return false;

      // 🔥 PRICE RANGE (variants + meals)
      const prices = [];

      if (it.variants) it.variants.forEach(v => prices.push(v.price));
      if (it.meals) it.meals.forEach(m => prices.push(m.price));

      if (prices.length) {
        const lowest = Math.min(...prices);
        if (minPrice && lowest < Number(minPrice)) return false;
        if (maxPrice && lowest > Number(maxPrice)) return false;
      }

      return true;
    });
  }, [query, category, minPrice, maxPrice, menuItems]);

  return (
    <div className="min-h-screen p-6 sm:p-12" style={{ backgroundColor: "#4e513c" }}>

      {/* HEADER */}
      <header className="max-w-6xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center sm:text-left">

          {/* LEFT: LOGO + TITLE */}
          <div className="flex flex-col items-center sm:flex-row sm:items-center sm:gap-3">
            {/* LOGO */}
            <img loading="lazy"
              src="/Images/logo.png"
              alt="Cafe Logo"
              className="h-10 sm:h-12 object-contain mb-2 sm:mb-0"
            />

            {/* TEXT */}
            <div>
              <h1
                className="text-2xl sm:text-4xl font-extrabold tracking-tight"
                style={GOLD_GRADIENT}
              >
                SNAKKERS-WE ARE TASTIER
              </h1>

              <p
                className="text-sm sm:text-base"
                style={{ ...GOLD_SOFT, opacity: 0.75 }}
              >
                Modern restaurant menu — filter & search
              </p>
            </div>
          </div>

          {/* RIGHT: CONTACT INFO */}
          <div className="flex flex-col items-center sm:items-end text-sm sm:text-base" style={GOLD_SOFT}>
            <p className="font-semibold">Snakkers Patti Branch</p>
            <p className="text-xs opacity-90">Opposite Catholic Church, Khemkarn Road, Thakarpura, Patti</p>
            <p className="font-bold mt-1 text-lg">Free Home Delivery</p>
            <p className="font-mono text-lg">No: 8150801313</p>
          </div>

        </div>
      </header>


      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* SIDEBAR */}
        <aside className="lg:col-span-1 p-5 rounded-2xl shadow-xl"
          style={{ backgroundColor: "#4e513c", color: "#ffd700" }}>

          {/* SEARCH */}
          <div className="mb-4">
            <label className="block text-sm mb-2" style={GOLD_SOFT}>Search</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              className="w-full px-3 py-2 rounded-lg border"
              style={{
                backgroundColor: "#3f4230",
                color: "#ffd700",
                borderColor: "#b89f40",
              }}
            />
          </div>

          {/* CATEGORY (ONLY ONE – FIXED) */}
          <div className="mb-4">
            <label className="block text-sm mb-2" style={GOLD_SOFT}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border"
              style={{
                backgroundColor: "#3f4230",
                color: "#ffd700",
                borderColor: "#b89f40",
              }}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} style={{ color: "#ffffff" }}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* PRICE RANGE */}
          <div className="mb-4">
            <label className="block text-sm mb-2" style={GOLD_SOFT}>Price Range</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-1/2 px-3 py-2 rounded-lg border"
                style={{
                  backgroundColor: "#3f4230",
                  color: "#ffd700",
                  borderColor: "#b89f40",
                }}
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-1/2 px-3 py-2 rounded-lg border"
                style={{
                  backgroundColor: "#3f4230",
                  color: "#ffd700",
                  borderColor: "#b89f40",
                }}
              />
            </div>
          </div>
        </aside>

        {/* MENU LIST */}
        <section className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl shadow-xl overflow-hidden"
                style={{ backgroundColor: "#4e513c" }}
              >
                {/* IMAGE */}
                <div className="relative h-44 sm:h-56">
                  <img loading="lazy" src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full"
                    style={{ backgroundColor: "rgba(0,0,0,0.4)", ...GOLD_SOFT }}>
                    {item.category}
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-4">

                  {/* NAME + DOT */}
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg" style={GOLD_GRADIENT}>
                      {item.name}
                    </h3>
                    {item.type && (
                      <span
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          backgroundColor: item.type === "veg" ? "#0f8a0f" : "#c40000",
                          border: "2px solid #ffd700",
                          boxShadow: "0 0 6px rgba(255,215,0,0.4)"
                        }}
                      />
                    )}
                  </div>

                  {item.description && (
                    <p className="text-sm mt-1" style={{ ...GOLD_SOFT, opacity: 0.8 }}>
                      {item.description}
                    </p>
                  )}

                  {/* VARIANTS */}
                  {item.variants && (
                    <div className="mt-3 p-3 rounded-lg text-sm"
                      style={{
                        backgroundColor: "rgba(255,215,0,0.08)",
                        border: "1px solid rgba(255,215,0,0.3)"
                      }}>
                      {item.variants.map((v, i) => (
                        <div key={i} className="flex justify-between py-1">
                          <span>{v.size}</span>
                          <span>₹{v.price}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* MEALS */}
                  {item.meals && (
                    <div className="mt-4 p-3 rounded-lg text-sm"
                      style={{
                        backgroundColor: "rgba(0,128,0,0.12)",
                        border: "1px solid rgba(0,255,0,0.35)"
                      }}>
                      <p className="mb-2 font-semibold" style={GOLD_GRADIENT}>
                        Make it a Meal
                      </p>
                      {item.meals.map((meal, i) => (
                        <div key={i} className="flex justify-between">
                          <div>
                            <p>{meal.name}</p>
                            <p className="text-xs opacity-80">{meal.includes}</p>
                          </div>
                          <span>₹{meal.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}

          </div>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto mt-12 text-center text-sm"
        style={{ color: "#ffd700" }}>
        © SNAKKERS — Built with ❤️
      </footer>
    </div>
  );
}
