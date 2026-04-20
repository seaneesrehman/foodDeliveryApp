export default function Restaurants({ restaurants, loading, onViewRestaurant }) {
  if (loading) {
    return <div className="loading">Loading restaurants...</div>
  }

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>Available Restaurants</h2>
      <div className="restaurants-grid">
        {restaurants.map(restaurant => (
          <div key={restaurant.id} className="restaurant-card">
            <div className="restaurant-header">
              <div className="restaurant-name">{restaurant.name}</div>
              <div className="restaurant-info">⭐ {restaurant.rating} • ⏱️ {restaurant.delivery_time} min</div>
            </div>
            <div className="restaurant-body">
              <div className="restaurant-desc">{restaurant.description}</div>
              <div className="restaurant-meta">
                <span>📍 {restaurant.address}</span>
              </div>
              <button 
                className="btn-view"
                onClick={() => onViewRestaurant(restaurant)}
              >
                View Menu
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
