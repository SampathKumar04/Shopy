import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const userId = localStorage.getItem('userID')

  useEffect(() => {
    axios.get('http://localhost:3000/orders')
      .then((response) => setOrders(response.data.filter((order) => order.customer_id === userId)))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [userId])

  return (
    <>
      <Navbar />
      <main className="orders-page">
        <header className="page-heading">
          <span className="eyebrow">Your account</span>
          <h1>Your orders</h1>
          <p>Review every order placed with SHOPY.</p>
        </header>

        {loading ? <p className="order-message">Loading your orders…</p> : (
          orders.length ? <section className="orders-list">
            {orders.map((order) => (
              <article className="order-card" key={order.id}>
                <img src={order.product_image} alt={order.product_name} />
                <div className="order-info">
                  <span className="order-status">Order placed</span>
                  <h2>{order.product_name}</h2>
                  <p>Placed on {order.order_date} · Quantity: {order.product_quantity}</p>
                  <strong>₹{Number(order.total).toLocaleString('en-IN')}</strong>
                </div>
              </article>
            ))}
          </section> : <section className="empty-orders">
            <h2>No orders yet</h2>
            <p>Your completed orders will appear here after checkout.</p>
          </section>
        )}
      </main>
    </>
  )
}

export default Orders
