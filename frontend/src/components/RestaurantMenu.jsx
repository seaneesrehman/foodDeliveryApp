export default function RestaurantMenu({ restaurant, onAddToCart, onBack }) {
  return (
    <div className="menu-container">
      <div style={{ marginBottom: '20px' }}>
        <button onClick={onBack} style={{ padding: '8px 16px', cursor: 'pointer' }}>
          ← Back to Restaurants
        </button>
      </div>

      <h2>{restaurant.name}</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>{restaurant.description}</p>

      <div className="menu-items">
        {restaurant.menu_items?.map(item => (
          <div key={item.id} className="menu-item">
            <div className="item-name">{item.name}</div>
            <div className="item-desc">{item.description}</div>
            <div style={{ fontSize: '12px', color: '#999', marginBottom: '10px' }}>
              Category: {item.category}
            </div>
            <div className="item-footer">
              <span className="item-price">£{item.price.toFixed(2)}</span>
              {item.available && (
                <button 
                  className="add-to-cart"
                  onClick={() => onAddToCart(item)}
                >
                  Add
                </button>
              )}
              {!item.available && (
                <span style={{ color: '#999', fontSize: '12px' }}>Out of Stock</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
