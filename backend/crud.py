from sqlalchemy.orm import Session
from fastapi import HTTPException
import models, schemas

# Products
def create_product(db: Session, product: schemas.ProductCreate):
    db_product = models.Product(**product.model_dump())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

def get_products(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Product).offset(skip).limit(limit).all()

# Business Logic: Orders & Inventory
def create_order(db: Session, order: schemas.OrderCreate):
    # 1. Verify Customer
    customer = db.query(models.Customer).filter(models.Customer.id == order.customer_id).first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    total_amount = 0.0
    order_items = []

    # 2. Verify Stock and Calculate Total
    for item in order.items:
        product = db.query(models.Product).filter(models.Product.id == item.product_id).with_for_update().first()
        if not product:
            raise HTTPException(status_code=404, detail=f"Product {item.product_id} not found")
        if product.quantity < item.quantity:
            raise HTTPException(status_code=400, detail=f"Insufficient stock for {product.name}. Available: {product.quantity}")
        
        # Deduct stock
        product.quantity -= item.quantity
        
        # Calculate totals
        item_total = product.price * item.quantity
        total_amount += item_total
        
        order_items.append(
            models.OrderItem(product_id=product.id, quantity=item.quantity, price_at_time=product.price)
        )

    # 3. Create Order
    db_order = models.Order(customer_id=order.customer_id, total_amount=total_amount)
    db.add(db_order)
    db.flush() # Get order ID

    for oi in order_items:
        oi.order_id = db_order.id
        db.add(oi)

    db.commit()
    db.refresh(db_order)
    return db_order