# Food Delivery App

A full-stack food delivery application built with FastAPI (backend) and React (frontend).

## Features

✅ User Authentication (Registration & Login)
✅ Browse Restaurants
✅ View Restaurant Menus
✅ Add Items to Cart
✅ Place Orders
✅ View Order History
✅ Order Status Tracking

## Project Structure

```
FoodDeliveryapp/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── models.py            # SQLAlchemy database models
│   ├── schemas.py           # Pydantic request/response schemas
│   ├── database.py          # Database configuration
│   ├── auth.py              # Authentication utilities
│   ├── seed.py              # Database seeding script
│   ├── requirements.txt      # Backend dependencies
│   └── food_delivery.db     # SQLite database
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main React component
│   │   ├── main.jsx         # Entry point
│   │   └── components/      # React components
│   ├── index.html           # HTML template
│   ├── vite.config.js       # Vite configuration
│   ├── package.json         # Node.js dependencies
│   └── node_modules/        # Installed packages
└── venv/                    # Python virtual environment
```

## Getting Started

### Backend Setup

1. **Activate Virtual Environment**
   ```bash
   source venv/bin/activate  # macOS/Linux
   ```

2. **Install Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Start Backend Server**
   ```bash
   cd backend
   uvicorn main:app --reload --port 8000
   ```

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Frontend Server**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/{id}` - Get restaurant details
- `POST /api/restaurants` - Create restaurant (admin)

### Menu
- `GET /api/restaurants/{id}/menu` - Get menu items
- `POST /api/restaurants/{id}/menu` - Add menu item (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/{id}` - Get order details
- `PUT /api/orders/{id}/status` - Update order status

## Sample Credentials

### Pre-populated Restaurants
1. **Pizza Palace** - Authentic Italian pizzas and pastas
2. **Curry House** - Traditional Indian cuisine
3. **Burger Barn** - Gourmet burgers and fries

### Creating Test Account
1. Register with new credentials on the app
2. Add your address and phone number
3. Browse restaurants and place orders

## Database

SQLite database (`food_delivery.db`) is automatically created on first run.

**Tables:**
- `users` - User accounts
- `restaurants` - Restaurant information
- `menu_items` - Food items
- `orders` - Customer orders
- `order_items` - Items in each order

## Technologies Used

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database
- **Pydantic** - Data validation
- **PyJWT** - JWT authentication
- **Uvicorn** - ASGI server

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client

## Running the App

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open: **http://localhost:3000**

## Default Ports
- Backend API: http://localhost:8000
- Frontend App: http://localhost:3000
- API Docs: http://localhost:8000/docs

## Future Enhancements

- Payment integration (Stripe/PayPal)
- Real-time order tracking
- Admin dashboard
- Restaurant ratings and reviews
- Promotional codes
- Multi-language support
- Mobile app (React Native)

## License

MIT License
