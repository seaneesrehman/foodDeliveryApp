import { useState, useEffect } from 'react'
import axios from 'axios'
import Login from './components/Login'
import Restaurants from './components/Restaurants'
import RestaurantMenu from './components/RestaurantMenu'
import Cart from './components/Cart'
import Orders from './components/Orders'

const API_BASE = '/api'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [currentView, setCurrentView] = useState('restaurants')
  const [restaurants, setRestaurants] = useState([])
  const [selectedRestaurant, setSelectedRestaurant] = useState(null)
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Check if user is logged in (from localStorage)
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    const savedToken = localStorage.getItem('token')
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser))
      setIsAuthenticated(true)
      axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`
    }
  }, [])

  // Fetch restaurants
  useEffect(() => {
    if (isAuthenticated) {
      fetchRestaurants()
    }
  }, [isAuthenticated])

  const fetchRestaurants = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE}/restaurants`)
      setRestaurants(response.data)
    } catch (err) {
      setError('Failed to fetch restaurants')
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async (username, email, password, isNewUser, phone = '', address = '') => {
    try {
      setLoading(true)
      setError('')
      
      let response
      if (isNewUser) {
        response = await axios.post(`${API_BASE}/auth/register`, {
          username,
          email,
          password,
          phone,
          address
        })
      } else {
        response = await axios.post(`${API_BASE}/auth/login`, {
          username,
          password
        })
      }

      const { access_token, user: userData } = response.data
      localStorage.setItem('token', access_token)
      localStorage.setItem('user', JSON.stringify(userData))
      
      axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`
      setUser(userData)
      setIsAuthenticated(true)
      setCurrentView('restaurants')
      setSuccess('Successfully logged in!')
    } catch (err) {
      setError(err.response?.data?.detail || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    delete axios.defaults.headers.common['Authorization']
    setUser(null)
    setIsAuthenticated(false)
    setCurrentView('login')
    setCart([])
    setSelectedRestaurant(null)
  }

  const handleViewRestaurant = (restaurant) => {
    setSelectedRestaurant(restaurant)
    setCurrentView('menu')
  }

  const handleAddToCart = (menuItem) => {
    const existingItem = cart.find(item => item.id === menuItem.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === menuItem.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...menuItem, quantity: 1 }])
    }
    setSuccess(`${menuItem.name} added to cart!`)
    setTimeout(() => setSuccess(''), 2000)
  }

  const handleRemoveFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId))
  }

  const handleUpdateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      handleRemoveFromCart(itemId)
    } else {
      setCart(cart.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      ))
    }
  }

  const handleCheckout = async (deliveryAddress) => {
    if (cart.length === 0) {
      setError('Cart is empty')
      return
    }

    try {
      setLoading(true)
      setError('')
      
      const orderData = {
        restaurant_id: selectedRestaurant.id,
        items: cart.map(item => ({
          menu_item_id: item.id,
          quantity: item.quantity
        })),
        delivery_address: deliveryAddress
      }

      const response = await axios.post(`${API_BASE}/orders`, orderData)
      setSuccess(`Order #${response.data.id} placed successfully!`)
      setCart([])
      setCurrentView('orders')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="container">
        <header>
          <h1>🍔 Food Delivery App</h1>
          <p>Order food online and get it delivered to your door</p>
        </header>
        <Login onLogin={handleLogin} loading={loading} error={error} success={success} />
      </div>
    )
  }

  return (
    <div>
      <header>
        <div className="container">
          <h1>🍔 Food Delivery</h1>
          <nav>
            <button onClick={() => setCurrentView('restaurants')}>Restaurants</button>
            <button onClick={() => setCurrentView('orders')}>My Orders</button>
            <button onClick={() => setCurrentView('cart')} style={{ position: 'relative' }}>
              Cart {cart.length > 0 && <span style={{ marginLeft: '5px' }}>({cart.length})</span>}
            </button>
            <button onClick={handleLogout}>Logout ({user?.username})</button>
          </nav>
        </div>
      </header>

      <div className="container">
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {currentView === 'restaurants' && (
          <Restaurants 
            restaurants={restaurants}
            loading={loading}
            onViewRestaurant={handleViewRestaurant}
          />
        )}

        {currentView === 'menu' && selectedRestaurant && (
          <RestaurantMenu
            restaurant={selectedRestaurant}
            onAddToCart={handleAddToCart}
            onBack={() => setCurrentView('restaurants')}
          />
        )}

        {currentView === 'cart' && (
          <Cart
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateQuantity}
            onCheckout={handleCheckout}
            loading={loading}
            restaurant={selectedRestaurant}
          />
        )}

        {currentView === 'orders' && (
          <Orders user={user} />
        )}
      </div>
    </div>
  )
}
