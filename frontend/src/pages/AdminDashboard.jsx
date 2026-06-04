import { useEffect, useState } from "react";
import API from "../api";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "admin") {
    return <h1>Access Denied</h1>;
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/api/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/api/orders/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchOrders();
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>

      {orders.map((order) => (
        <div key={order._id}>
          <h3>{order.user?.name}</h3>
          <p>{order.user?.email}</p>
          <p>Total: ₹{order.totalAmount}</p>
          <p>Status: {order.status}</p>

          <button onClick={() => updateStatus(order._id, "Processing")}>
            Processing
          </button>

          <button onClick={() => updateStatus(order._id, "Shipped")}>
            Shipped
          </button>

          <button onClick={() => updateStatus(order._id, "Delivered")}>
            Delivered
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;