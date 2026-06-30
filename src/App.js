import { useState, useEffect } from "react"    // Step 1 — imports at top

function App() {

  // Step 3 — state variables
  const [products, setProducts] = useState([])
  const [n, setN] = useState(5)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Step 4 — fetch data
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(err => {
        setError("Failed to load products")
        setLoading(false)
      })
  }, [])

  // Step 6 — loading and error
  if (loading) return <p>Loading products...</p>
  if (error) return <p>{error}</p>

  // Step 5 + 7 — input and product cards
  return (
    <div>
      <h1>Top N Products</h1>

      <input
        type="number"
        value={n}
        onChange={(e) => setN(Number(e.target.value))}
        min="1"
        max={products.length}
      />
      <label> products</label>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        {products.slice(0, n).map(product => (
          <div key={product.id} style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "16px",
            width: "200px"
          }}>
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100%", height: "150px", objectFit: "contain" }}
            />
            <h3 style={{ fontSize: "14px" }}>{product.title}</h3>
            <p style={{ fontWeight: "bold" }}>${product.price}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default App