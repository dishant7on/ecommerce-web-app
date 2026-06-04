import { useEffect, useState } from "react";
import API from "../api";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item._id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalAmount = cart.reduce((total, item) => total + item.price, 0);

  const placeOrder = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      const products = cart.map((item) => ({
        product: item._id,
        quantity: 1,
      }));

      await API.post(
        "/api/orders",
        { products, totalAmount },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.removeItem("cart");
      setCart([]);
      alert("Order placed successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Order failed");
    }
  };

  return (
    <div className="page">
      <h1 className="section-title">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="empty">Your cart is empty</div>
      ) : (
        <>
          {cart.map((item) => (
            <div className="card" key={item._id}>
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <button className="danger" onClick={() => removeFromCart(item._id)}>
                Remove
              </button>
            </div>
          ))}

          <div className="card">
            <h2>Total: ₹{totalAmount}</h2>
            <br />
            <button onClick={placeOrder}>Place Order</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;