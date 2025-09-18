import { useState } from "react";
import { products } from "./products";
import {
  hasOutOfStock,
  allAffordable,
  findByTag,
  totalPrice,
  sortByName,
  extractHashtags,
  isValidSwedishZip,
  maskEmails,
  deepCountTags,
  factorial,
  findByIdRecursive,
  setInStock,
  curry,
  priceAtMost,
} from "./exercises";

function App() {
  const [filter, setFilter] = useState("");
  const [onlyStock, setOnlyStock] = useState(false);
  const [sortDir, setSortDir] = useState("asc");

  const runTests = () => {
    console.clear();
    console.log("== HOFs ==");
    console.log("hasOutOfStock:", hasOutOfStock(products));
    console.log("allAffordable(500):", allAffordable(products, 500));
    console.log("findByTag('book'):", findByTag(products, "book"));
    console.log("totalPrice:", totalPrice(products));
    console.log(
      "sortByName desc:",
      sortByName(products, "desc").map((p) => p.name)
    );

    console.log("\n== Regex ==");
    console.log(
      "extractHashtags:",
      extractHashtags("Idag #frontend #Chas! #100DaysOfCode")
    );
    console.log(
      "isValidSwedishZip:",
      ["12345", "123 45", "12 345"].map(isValidSwedishZip)
    );
    console.log(
      "maskEmails:",
      maskEmails("Kontakta: user@example.com, test@chas.se")
    );

    console.log("\n== Rekursion ==");
    console.log("deepCountTags:", deepCountTags(products));
    console.log("factorial(5):", factorial(5));
    console.log("findByIdRecursive(3):", findByIdRecursive(products, 3));

    console.log("\n== FP ==");
    console.log(
      "setInStock id=2 true:",
      setInStock(products, 2, true).find((p) => p.id === 2)
    );
    const cheap = products.filter(priceAtMost(200));
    console.log(
      "priceAtMost(200):",
      cheap.map((p) => p.name)
    );
    const add = (a, b) => a + b;
    const cAdd = curry(add);
    console.log("curry(add)(2)(3):", cAdd(2)(3));
  };

  // Mini-app: filtrera, sortera, sök med regex
  let regex = null;
  if (filter.trim() !== "") {
    try {
      regex = new RegExp(filter, "i");
    } catch {
      regex = null;
    }
  }

  // 1. Filtrera produkter med regex
  let filtered = products;
  if (regex) {
    filtered = filtered.filter(
      (product) =>
        regex.test(product.name) || product.tags.some((tag) => regex.test(tag))
    );
  }

  // 2. Filtrera produkter med endast i lager
  if (onlyStock) {
    filtered = filtered.filter((product) => product.inStock);
  }

  // 3. Sortera produkter med asc/desc - använd sortByName
  filtered = sortByName(filtered, sortDir);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Avancerad JS</h1>
      <p style={{ color: "#666", marginBottom: "2rem" }}>
        HOFs • Regex • Rekursion • FP
      </p>

      <section style={{ marginBottom: "2rem" }}>
        <h2>Övningar</h2>
        <button
          onClick={runTests}
          style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#007acc",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Kör tester (se konsolen)
        </button>
      </section>

      <section>
        <h2>Mini-app: Produktlista med filter & sök</h2>
        <div
          style={{
            marginBottom: "1rem",
            display: "flex",
            gap: "1rem",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <input
            type="search"
            placeholder="Sök (regex stöds)"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{
              padding: "0.5rem",
              border: "1px solid #ddd",
              borderRadius: "4px",
              minWidth: "200px",
            }}
          />
          <select
            value={sortDir}
            onChange={(e) => setSortDir(e.target.value)}
            style={{
              padding: "0.5rem",
              border: "1px solid #ddd",
              borderRadius: "4px",
            }}
          >
            <option value="asc">Namn ↑</option>
            <option value="desc">Namn ↓</option>
          </select>
          <label
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <input
              type="checkbox"
              checked={onlyStock}
              onChange={(e) => setOnlyStock(e.target.checked)}
            />
            Endast i lager
          </label>
        </div>

        <div style={{ display: "grid", gap: ".5rem", marginTop: "1rem" }}>
          {filtered.length === 0 ? (
            <p style={{ color: "#666", fontStyle: "italic" }}>
              Inga produkter hittades
            </p>
          ) : (
            filtered.map((p) => (
              <article
                key={p.id}
                style={{
                  border: "1px solid #ddd",
                  padding: ".5rem",
                  borderRadius: "6px",
                  backgroundColor: p.inStock ? "#f9f9f9" : "#f5f5f5",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 0.5rem 0",
                    color: p.inStock ? "#000" : "#666",
                  }}
                >
                  {p.name}
                </h3>
                <p style={{ margin: "0 0 0.5rem 0" }}>
                  <strong>{p.price} kr</strong>{" "}
                  <span
                    style={{
                      color: p.inStock ? "green" : "red",
                      fontWeight: "500",
                    }}
                  >
                    {p.inStock ? "I lager" : "Slut"}
                  </span>
                </p>
                <p style={{ opacity: 0.7, margin: 0 }}>
                  {p.tags.map((t) => `#${t}`).join(" ")}
                </p>
              </article>
            ))
          )}
        </div>

        <p style={{ marginTop: "1rem", color: "#666", fontSize: "0.9em" }}>
          Visar {filtered.length} av {products.length} produkter
        </p>
      </section>
    </div>
  );
}

export default App;
