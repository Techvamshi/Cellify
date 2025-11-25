from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime
import os

app = FastAPI(title="Cellify - Sell Your Phone Instantly", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173","*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class PhoneBrand(BaseModel):
    id: str
    name: str
    logo: str
    models: List[str]

class PhoneQuoteRequest(BaseModel):
    brand: str
    model: str
    condition: str
    storage: str

class PhoneQuote(BaseModel):
    id: str
    brand: str
    model: str
    condition: str
    storage: str
    price: int
    timestamp: datetime

# Sample data
phone_brands = [
    PhoneBrand(
        id="apple",
        name="Apple",
        logo="🍎",
        models=["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15", "iPhone 14 Pro Max",
                "iPhone 14 Pro", "iPhone 14", "iPhone 13 Pro Max", "iPhone 13 Pro",
                "iPhone 13", "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12"]
    ),
    PhoneBrand(
        id="samsung",
        name="Samsung",
        logo="📱",
        models=["Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy S23 Ultra",
                "Galaxy S23+", "Galaxy S23", "Galaxy Z Fold 5", "Galaxy Z Flip 5"]
    ),
    PhoneBrand(
        id="oneplus",
        name="OnePlus",
        logo="⚡",
        models=["OnePlus 12", "OnePlus 11", "OnePlus 10 Pro", "OnePlus 9 Pro", "OnePlus 9"]
    ),
    PhoneBrand(
        id="xiaomi",
        name="Xiaomi",
        logo="📶",
        models=["Xiaomi 14", "Xiaomi 13 Pro", "Xiaomi 13", "Redmi Note 13 Pro", "Redmi Note 13"]
    )
]

quotes_db = []

if os.path.exists("../frontend/dist"):
    app.mount("/", StaticFiles(directory="../frontend/dist", html=True), name="static")

# API Routes
@app.get("/")
async def read_root():
    return {"message": "PhoneCash API is running!"}

@app.get("/api/brands")
async def get_brands():
    return {"brands": [brand.dict() for brand in phone_brands]}

@app.post("/api/get-quote")
async def get_quote(quote_request: PhoneQuoteRequest):
    # Simulate price calculation
    base_prices = {
        'iPhone 15 Pro Max': 80000, 'iPhone 15 Pro': 70000, 'iPhone 15': 60000,
        'iPhone 14 Pro Max': 65000, 'iPhone 14 Pro': 55000, 'iPhone 14': 45000,
        'iPhone 13 Pro Max': 50000, 'iPhone 13 Pro': 45000, 'iPhone 13': 40000,
        'iPhone 12 Pro Max': 35000, 'iPhone 12 Pro': 30000, 'iPhone 12': 25000,
        'Galaxy S24 Ultra': 75000, 'Galaxy S24+': 60000, 'Galaxy S24': 50000,
        'Galaxy S23 Ultra': 55000, 'Galaxy S23+': 45000, 'Galaxy S23': 35000,
        'Galaxy Z Fold 5': 80000, 'Galaxy Z Flip 5': 60000,
        'OnePlus 12': 45000, 'OnePlus 11': 35000, 'OnePlus 10 Pro': 30000,
        'OnePlus 9 Pro': 25000, 'OnePlus 9': 20000,
        'Xiaomi 14': 40000, 'Xiaomi 13 Pro': 35000, 'Xiaomi 13': 30000,
        'Redmi Note 13 Pro': 20000, 'Redmi Note 13': 15000
    }

    condition_multipliers = {'flawless': 0.85, 'good': 0.70, 'average': 0.55}
    storage_addons = {'64GB': 0, '128GB': 2000, '256GB': 5000, '512GB': 8000}

    base_price = base_prices.get(quote_request.model, 20000)
    final_price = int(base_price * condition_multipliers.get(quote_request.condition, 0.6) + storage_addons.get(quote_request.storage, 0))

    quote = PhoneQuote(
        id=str(uuid.uuid4()),
        brand=quote_request.brand,
        model=quote_request.model,
        condition=quote_request.condition,
        storage=quote_request.storage,
        price=final_price,
        timestamp=datetime.now()
    )

    quotes_db.append(quote)

    return {
        "success": True,
        "quote_id": quote.id,
        "price": final_price,
        "message": f"Your {quote_request.model} in {quote_request.condition} condition is worth ₹{final_price:,}!"
    }

@app.get("/api/quotes")
async def get_quotes():
    return {"quotes": [quote.dict() for quote in quotes_db]}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)