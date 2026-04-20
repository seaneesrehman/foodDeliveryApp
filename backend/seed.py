from sqlalchemy.orm import Session
import models
from database import SessionLocal, engine

def seed_database():
    """Add sample data to the database"""
    db = SessionLocal()
    
    # Create tables
    models.Base.metadata.create_all(bind=engine)
    
    # Check if data already exists
    if db.query(models.Restaurant).first():
        print("Database already seeded!")
        return
    
    # Add sample restaurants
    restaurants = [
        models.Restaurant(
            name="Pizza Palace",
            description="Authentic Italian pizzas and pastas",
            address="123 Main St, London",
            rating=4.8,
            delivery_time=30
        ),
        models.Restaurant(
            name="Curry House",
            description="Traditional Indian cuisine",
            address="456 Oak Ave, London",
            rating=4.6,
            delivery_time=35
        ),
        models.Restaurant(
            name="Burger Barn",
            description="Gourmet burgers and fries",
            address="789 Elm Rd, London",
            rating=4.4,
            delivery_time=25
        )
    ]
    
    db.add_all(restaurants)
    db.commit()
    
    # Add menu items
    menu_items = [
        # Pizza Palace menu
        models.MenuItem(
            restaurant_id=1,
            name="Margherita Pizza",
            description="Fresh mozzarella, basil, and tomato",
            price=12.99,
            category="Pizza"
        ),
        models.MenuItem(
            restaurant_id=1,
            name="Pepperoni Pizza",
            description="Classic pepperoni with extra cheese",
            price=14.99,
            category="Pizza"
        ),
        models.MenuItem(
            restaurant_id=1,
            name="Spaghetti Carbonara",
            description="Creamy pasta with bacon",
            price=11.99,
            category="Pasta"
        ),
        # Curry House menu
        models.MenuItem(
            restaurant_id=2,
            name="Chicken Tikka Masala",
            description="Tender chicken in creamy tomato sauce",
            price=13.99,
            category="Curry"
        ),
        models.MenuItem(
            restaurant_id=2,
            name="Biryani",
            description="Aromatic rice with lamb and spices",
            price=15.99,
            category="Rice"
        ),
        models.MenuItem(
            restaurant_id=2,
            name="Naan Bread",
            description="Traditional Indian flatbread",
            price=3.99,
            category="Bread"
        ),
        # Burger Barn menu
        models.MenuItem(
            restaurant_id=3,
            name="Classic Burger",
            description="Beef patty with lettuce, tomato, onion",
            price=9.99,
            category="Burger"
        ),
        models.MenuItem(
            restaurant_id=3,
            name="Bacon Cheese Burger",
            description="Double patty with bacon and cheddar",
            price=12.99,
            category="Burger"
        ),
        models.MenuItem(
            restaurant_id=3,
            name="French Fries",
            description="Golden crispy fries",
            price=4.99,
            category="Sides"
        ),
    ]
    
    db.add_all(menu_items)
    db.commit()
    
    print("Database seeded successfully!")
    db.close()

if __name__ == "__main__":
    seed_database()
