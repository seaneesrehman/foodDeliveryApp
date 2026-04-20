import { useState } from 'react'

export default function Cart({ cart, onRemoveFromCart, onUpdateQuantity, onCheckout, loading, restaurant }) {
  const [deliveryAddress, setDeliveryAddress] = useState('')

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  if (cart.length === 0) {
    return (
      <div className="cart-section">
        <h2>Shopping Cart</h2>
        <div className="cart-empty">📭 Your cart is empty</div>
      </div>
    )
  }

  const handleCheckout = (e) => {
    e.preventDefault()
    if (!deliveryAddress.trim()) {
      alert('Please enter a delivery address')
      return
    }
    onCheckout(deliveryAddress)
  }

  return (
    <div className="cart-section">
      <h2>Shopping Cart {restaurant && `- ${restaurant.name}`}</h2>
      
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div>
              <div style={{ fontWeight: '600', marginBottom: '5px' }}>{item.name}</div>
              <div style={{ color: '#666', fontSize: '14px' }}>
                £{item.price.toFixed(2)} × 
                <input 
                  type="number" 
                  min="1" 
                  value={item.quantity}
                  onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
                  style={{ width: '50px', marginLeft: '5px', padding: '4px' }}
                />
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: '600', marginBottom: '5px' }}>
                £{(item.price * item.quantity).toFixed(2)}
              </div>
              <button 
                onClick={() => onRemoveFromCart(item.id)}
                style={{
                  padding: '4px 8px',
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total">
        Total: £{total.toFixed(2)}
      </div>

      <form onSubmit={handleCheckout}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
            Delivery Address
          </label>
          <input
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="Enter your delivery address"
            required
            disabled={loading}
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '2px solid #ddd' }}
          />
        </div>
        <button 
          type="submit"
          className="checkout-btn"
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Place Order'}
        </button>
      </form>
    </div>
  )
}
