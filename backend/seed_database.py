"""
Seed database with initial data from frontend mock data
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'incort_ro')]

# Categories data
categories_data = [
    {"name": "Accesorii", "slug": "accesorii", "icon": "Wrench"},
    {"name": "Alpinism", "slug": "alpinism", "icon": "Mountain"},
    {"name": "Army", "slug": "army", "icon": "Shield"},
    {"name": "Arzătoare & Aprinderea Focului", "slug": "arzatoare", "icon": "Flame"},
    {"name": "Cutite & Bricege & Unelte", "slug": "cutite", "icon": "Sword"},
    {"name": "Iluminare & Accesorii", "slug": "iluminare", "icon": "Lightbulb"},
    {"name": "Corturi", "slug": "corturi", "icon": "Tent"},
    {"name": "Rucsacuri", "slug": "rucsacuri", "icon": "Backpack"},
    {"name": "Îmbrăcăminte", "slug": "imbracaminte", "icon": "Shirt"},
    {"name": "Încălțăminte", "slug": "incaltaminte", "icon": "Boot"},
    {"name": "Mobilier Camping", "slug": "mobilier", "icon": "Armchair"},
    {"name": "Saci de Dormit & Saltele", "slug": "dormit", "icon": "BedDouble"},
    {"name": "Snow", "slug": "snow", "icon": "Snowflake"},
    {"name": "Barci", "slug": "barci", "icon": "Ship"},
]

# Products data
products_data = [
    {
        "name": "Briceag Victorinox Classic SD Red",
        "slug": "briceag-victorinox-classic-sd-red",
        "price": 99.00,
        "oldPrice": 129.00,
        "category": "Cutite & Bricege & Unelte",
        "categorySlug": "cutite",
        "brand": "Victorinox",
        "images": [
            "https://images.unsplash.com/photo-1616277434249-1ea8218f973e?w=500&q=80",
            "https://images.unsplash.com/photo-1611260423293-c3e8c45c5f10?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 50,
        "description": "Briceag clasic Victorinox cu 7 functii: lama mica, foarfece, pila de unghii, sapa, inel cheie, penset si scobitori. Dimensiuni compacte: 58mm.",
        "features": ["Lama inox", "7 functii", "Garantie pe viata", "Made in Switzerland"],
        "specifications": {
            "Lungime": "58mm",
            "Greutate": "21g",
            "Material lama": "Otel inoxidabil",
            "Culoare": "Rosu",
            "Garantie": "Viata"
        }
    },
    {
        "name": "Cort Vango Pulsar Pro 300",
        "slug": "cort-vango-pulsar-pro-300",
        "price": 1299.00,
        "category": "Corturi",
        "categorySlug": "corturi",
        "brand": "Vango",
        "images": [
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500&q=80",
            "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 15,
        "description": "Cort tunel pentru 3 persoane, perfect pentru expeditii montane. Structura robusta, rezistent la vant si ploaie.",
        "features": ["3 persoane", "Impermeabil 5000mm", "Usor 3.5kg", "Doua intrari"],
        "specifications": {
            "Capacitate": "3 persoane",
            "Greutate": "3.5kg",
            "Impermeabilitate": "5000mm",
            "Dimensiuni": "440 x 215 x 125cm",
            "Sezon": "3 sezoane"
        }
    },
    {
        "name": "Rucsac Tashev Mount 100L",
        "slug": "rucsac-tashev-mount-100l",
        "price": 749.00,
        "oldPrice": 899.00,
        "category": "Rucsacuri",
        "categorySlug": "rucsacuri",
        "brand": "Tashev",
        "images": [
            "https://images.unsplash.com/photo-1622260614153-03223fb72052?w=500&q=80",
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 25,
        "description": "Rucsac de trekking 100L cu sistem de sustinere ergonomic, ideal pentru expeditii lungi. Multiple compartimente si buzunare.",
        "features": ["100L capacitate", "Suport lombar", "Husa ploaie", "Sistem hidratare"],
        "specifications": {
            "Capacitate": "100L",
            "Greutate": "2.8kg",
            "Material": "Poliester 600D",
            "Dimensiuni": "75 x 35 x 30cm",
            "Culoare": "Verde/Gri"
        }
    },
    {
        "name": "Snowboard Raven Pale Palmer 158cm",
        "slug": "snowboard-raven-pale-palmer-158",
        "price": 899.00,
        "oldPrice": 1199.00,
        "category": "Snow",
        "categorySlug": "snow",
        "brand": "Raven",
        "images": [
            "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80",
            "https://images.unsplash.com/photo-1522056615691-da7b8106c665?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 10,
        "description": "Snowboard all-mountain versatil, perfect pentru intermediari si avansati. Profil rocker-camber-rocker.",
        "features": ["All-mountain", "Rocker-camber", "True Twin", "Flex 5/10"],
        "specifications": {
            "Lungime": "158cm",
            "Latime": "25.4cm",
            "Profil": "Rocker-Camber-Rocker",
            "Nivel": "Intermediar/Avansat",
            "Flex": "5/10"
        }
    },
    {
        "name": "Sac Dormit Mountain Equipment Glacier 450",
        "slug": "sac-dormit-glacier-450",
        "price": 549.00,
        "category": "Saci de Dormit & Saltele",
        "categorySlug": "dormit",
        "brand": "Mountain Equipment",
        "images": [
            "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 30,
        "description": "Sac de dormit cu puf 450g, temperatura confort -10°C. Perfect pentru expeditii montane.",
        "features": ["Puf 450g", "-10°C confort", "Ultrausor 1.2kg", "Compresibil"],
        "specifications": {
            "Temperatura confort": "-10°C",
            "Greutate": "1.2kg",
            "Umplutură": "Puf 450g",
            "Lungime": "215cm",
            "Sezon": "3-4 sezoane"
        }
    },
    {
        "name": "Lanterna LED Fenix PD36R 1600 Lumeni",
        "slug": "lanterna-fenix-pd36r",
        "price": 399.00,
        "oldPrice": 499.00,
        "category": "Iluminare & Accesorii",
        "categorySlug": "iluminare",
        "brand": "Fenix",
        "images": [
            "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 40,
        "description": "Lanterna tactica LED profesionala, 1600 lumeni, reincarcabila USB-C. Rezistenta la apa si socuri.",
        "features": ["1600 lumeni", "USB-C", "IPX8 waterproof", "5 moduri"],
        "specifications": {
            "Lumeni": "1600lm",
            "Distanta": "283m",
            "Autonomie": "115h",
            "Baterie": "5000mAh Li-ion",
            "Rezistenta": "IPX8"
        }
    },
    {
        "name": "Arzator Multifuel Primus OmniFuel",
        "slug": "arzator-primus-omnifuel",
        "price": 679.00,
        "category": "Arzătoare & Aprinderea Focului",
        "categorySlug": "arzatoare",
        "brand": "Primus",
        "images": [
            "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 20,
        "description": "Arzator multifuel profesional pentru expeditii. Functioneaza cu gaz, benzina, motorina si parafina.",
        "features": ["Multi-combustibil", "Presurizat", "Compact", "Fierbere rapida"],
        "specifications": {
            "Putere": "3000W",
            "Greutate": "341g",
            "Combustibili": "Gaz/Benzina/Motorina",
            "Timp fierbere": "3.5 min/L",
            "Temperatura minima": "-40°C"
        }
    },
    {
        "name": "Bocanci Montane Salomon Quest 4D GTX",
        "slug": "bocanci-salomon-quest-4d",
        "price": 1099.00,
        "oldPrice": 1299.00,
        "category": "Încălțăminte",
        "categorySlug": "incaltaminte",
        "brand": "Salomon",
        "images": [
            "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 35,
        "description": "Bocanci profesionali de trekking cu membrana Gore-Tex, suport glezna 4D, ideal pentru drumetii grele.",
        "features": ["Gore-Tex", "Suport 4D", "Contagrip", "Ortholite"],
        "specifications": {
            "Membrana": "Gore-Tex",
            "Talpa": "Contagrip",
            "Greutate": "620g",
            "Suport": "4D Advanced Chassis",
            "Sezon": "4 sezoane"
        }
    },
    {
        "name": "Jacheta Hardshell North Face Summit L5",
        "slug": "jacheta-north-face-summit-l5",
        "price": 1899.00,
        "category": "Îmbrăcăminte",
        "categorySlug": "imbracaminte",
        "brand": "The North Face",
        "images": [
            "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 18,
        "description": "Jacheta hardshell profesionala pentru alpinism extrem. Gore-Tex Pro, rezistenta maxima.",
        "features": ["Gore-Tex Pro", "Summit Series", "Ventilatie", "Hood ajustabil"],
        "specifications": {
            "Material": "Gore-Tex Pro 3L",
            "Greutate": "440g",
            "Impermeabilitate": "28000mm",
            "Respirabilitate": "40000g/m²/24h",
            "Utilizare": "Alpinism extrem"
        }
    },
    {
        "name": "Cutit Supravietuire Gerber Bear Grylls Ultimate",
        "slug": "cutit-gerber-bear-grylls",
        "price": 299.00,
        "oldPrice": 379.00,
        "category": "Cutite & Bricege & Unelte",
        "categorySlug": "cutite",
        "brand": "Gerber",
        "images": [
            "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 45,
        "description": "Cutit fix de supravietuire cu lama serrated, kit emergency in maner. Design Bear Grylls.",
        "features": ["Lama serrated", "Kit emergency", "Fire starter", "Teaca nylon"],
        "specifications": {
            "Lungime lama": "12cm",
            "Lungime totala": "24cm",
            "Material lama": "7Cr17MoV",
            "Maner": "Rubber TPE",
            "Greutate": "230g"
        }
    },
    {
        "name": "Saltea Autogonflabila Therm-a-Rest NeoAir",
        "slug": "saltea-thermarest-neoair",
        "price": 649.00,
        "category": "Saci de Dormit & Saltele",
        "categorySlug": "dormit",
        "brand": "Therm-a-Rest",
        "images": [
            "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 22,
        "description": "Saltea autogonflabila ultralight cu izolatie termica R-value 4.2. Perfecta pentru 4 sezoane.",
        "features": ["R-value 4.2", "Autogonflabila", "Ultralight 430g", "Compacta"],
        "specifications": {
            "R-value": "4.2",
            "Greutate": "430g",
            "Dimensiuni": "183 x 51 x 6.4cm",
            "Pachet": "23 x 10cm",
            "Sezon": "4 sezoane"
        }
    },
    {
        "name": "Scaun Pliant Camping Helinox Chair One",
        "slug": "scaun-helinox-chair-one",
        "price": 449.00,
        "oldPrice": 529.00,
        "category": "Mobilier Camping",
        "categorySlug": "mobilier",
        "brand": "Helinox",
        "images": [
            "https://images.unsplash.com/photo-1510035768711-c9b5ec55f2f3?w=500&q=80"
        ],
        "inStock": True,
        "stockQuantity": 28,
        "description": "Scaun pliant ultralight pentru camping. Structura aluminiu aeronautic, suporta 145kg.",
        "features": ["Ultralight 960g", "Suporta 145kg", "Compact", "Durabil"],
        "specifications": {
            "Greutate": "960g",
            "Capacitate": "145kg",
            "Inaltime": "66cm",
            "Material cadru": "Aluminiu TH72M",
            "Dimensiuni pachet": "35 x 10cm"
        }
    }
]

async def seed_categories():
    """Seed categories collection."""
    print("Seeding categories...")
    
    # Clear existing categories
    await db.categories.delete_many({})
    
    category_map = {}
    for cat_data in categories_data:
        cat_data["productsCount"] = 0
        cat_data["createdAt"] = datetime.utcnow()
        cat_data["updatedAt"] = datetime.utcnow()
        result = await db.categories.insert_one(cat_data)
        category_map[cat_data["slug"]] = str(result.inserted_id)
        print(f"  ✓ Created category: {cat_data['name']}")
    
    return category_map

async def seed_products(category_map):
    """Seed products collection."""
    print("\nSeeding products...")
    
    # Clear existing products
    await db.products.delete_many({})
    
    for prod_data in products_data:
        # Add category ID
        prod_data["categoryId"] = category_map.get(prod_data["categorySlug"], "")
        prod_data["rating"] = 4.5  # Default rating
        prod_data["reviewsCount"] = 0
        prod_data["createdAt"] = datetime.utcnow()
        prod_data["updatedAt"] = datetime.utcnow()
        
        await db.products.insert_one(prod_data)
        
        # Update category product count
        await db.categories.update_one(
            {"_id": prod_data["categoryId"]},
            {"$inc": {"productsCount": 1}}
        )
        
        print(f"  ✓ Created product: {prod_data['name']}")

async def create_admin_user():
    """Create default admin user."""
    print("\nCreating admin user...")
    
    # Check if admin exists
    existing_admin = await db.users.find_one({"email": "admin@incort.ro"})
    if existing_admin:
        print("  ✓ Admin user already exists")
        return
    
    from utils.auth import get_password_hash
    
    admin_user = {
        "email": "admin@incort.ro",
        "password": get_password_hash("admin123"),
        "firstName": "Admin",
        "lastName": "InCort",
        "phone": "+40212345678",
        "role": "admin",
        "addresses": [],
        "createdAt": datetime.utcnow(),
        "updatedAt": datetime.utcnow()
    }
    
    await db.users.insert_one(admin_user)
    print("  ✓ Created admin user: admin@incort.ro / admin123")

async def main():
    print("=" * 50)
    print("InCort.ro Database Seeding")
    print("=" * 50)
    
    try:
        category_map = await seed_categories()
        await seed_products(category_map)
        await create_admin_user()
        
        print("\n" + "=" * 50)
        print("✅ Database seeding completed successfully!")
        print("=" * 50)
        print("\nAdmin credentials:")
        print("  Email: admin@incort.ro")
        print("  Password: admin123")
        print("\n" + "=" * 50)
        
    except Exception as e:
        print(f"\n❌ Error seeding database: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(main())
