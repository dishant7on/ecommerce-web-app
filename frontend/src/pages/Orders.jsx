import { useEffect, useState } from "react";
import API from "../api";

function Orders() {
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("token");

  if (!token) {
    return <h1>Please Login First</h1>;
  }

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/api/orders/my-orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrders(res.data);
      } catch (error) {
        alert(error.response?.data?.message || "Failed");
      }
    };

    fetchOrders();
  }, [token]);

  return (
    <div>
      <h1>My Orders</h1>

      {orders.map((order) => (
        <div key={order._id}>
          <p>Order ID: {order._id}</p>
          <p>Status: {order.status}</p>
          <p>Total: ₹{order.totalAmount}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Orders;