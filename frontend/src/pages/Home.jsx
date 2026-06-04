import { useEffect, useState } from "react";
import API from "../api";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/api/products");
        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart");
  };

  return (
    <div className="store-page">
      <aside className="sidebar">
        <h3>Categories</h3>
        <p>Electronics</p>
        <p>Fashion</p>
        <p>Home & Living</p>
        <p>Accessories</p>
        <p>Gaming</p>
        <p>Mobiles</p>
      </aside>

      <main className="main-content">
        <section className="hero-banner">
          <div>
            <span>New Trending</span>
            <h1>Discover Premium Products</h1>
            <p>Shop the latest items with smooth cart, checkout, and order tracking.</p>
            <button>Explore Now</button>
          </div>
        </section>

        <h2 className="section-title">Recommended Items</h2>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product._id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <strong>₹{product.price}</strong>
              <small>Stock: {product.stock}</small>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Home;