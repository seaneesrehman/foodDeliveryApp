import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE = '/api'

export default function Orders({ user }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE}/orders`)
      setOrders(response.data)
    } catch (err) {
      console.error('Failed to fetch orders')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading orders...</div>
  }

  if (orders.length === 0) {
    return (
      <div className="orders-list">
        <h2>My Orders</h2>
        <div className="cart-empty">📋 No orders yet</div>
      </div>
    )
  }

  return (
    <div className="orders-list">
      <h2>My Orders</h2>
      {orders.map(order => (
        <div key={order.id} className="order-card">
          <div style={{ marginBottom: '10px' }}>
            <strong>Order #{order.id}</strong>
            <span className={`order-status status-${order.status}`}>
              {order.status.toUpperCase()}
            </span>
          </div>
          
          <div style={{ marginBottom: '10px', color: '#666', fontSize: '14px' }}>
            <div>📅 {new Date(order.created_at).toLocaleString()}</div>
            <div>🏪 Restaurant ID: {order.restaurant_id}</div>
            <div>📍 {order.delivery_address}</div>
          </div>

          <div style={{ marginBottom: '10px' }}>
            <strong>Items:</strong>
            {order.items?.map(item => (
              <div key={item.id} style={{ marginLeft: '10px', fontSize: '14px' }}>
                • Item #{item.menu_item_id} × {item.quantity} = £{item.price.toFixed(2)}
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid #ddd', paddingTop: '10px' }}>
            <strong>Total: £{order.total_price.toFixed(2)}</strong>
          </div>
        </div>
      ))}
    </div>
  )
}
