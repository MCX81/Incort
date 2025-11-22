# InCort.ro - Backend & Frontend Integration Contracts

## 1. API Endpoints Structure

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user (returns JWT token)
- `GET /api/auth/me` - Get current user info
- `PUT /api/auth/update-profile` - Update user profile
- `POST /api/auth/change-password` - Change password

### Products
- `GET /api/products` - Get all products (with filters, pagination)
- `GET /api/products/:id` - Get single product by ID
- `GET /api/products/slug/:slug` - Get single product by slug
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)
- `POST /api/products/bulk-import` - Import multiple products (admin only)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (admin only)
- `PUT /api/categories/:id` - Update category (admin only)
- `DELETE /api/categories/:id` - Delete category (admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/:itemId` - Update cart item quantity
- `DELETE /api/cart/remove/:itemId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart

### Wishlist
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/wishlist/add/:productId` - Add product to wishlist
- `DELETE /api/wishlist/remove/:productId` - Remove product from wishlist

### Orders
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order details
- `POST /api/orders/create` - Create new order
- `GET /api/orders/admin/all` - Get all orders (admin only)
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Reviews
- `GET /api/reviews/product/:productId` - Get all reviews for a product
- `POST /api/reviews` - Create review for product
- `PUT /api/reviews/:id` - Update own review
- `DELETE /api/reviews/:id` - Delete own review

### Payment (Netopia)
- `POST /api/payment/initiate` - Initiate payment with Netopia
- `POST /api/payment/callback` - Handle Netopia callback (IPN)
- `GET /api/payment/status/:orderId` - Check payment status

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/products/export` - Export products to CSV/JSON
- `POST /api/admin/products/import` - Import products from CSV/JSON

## 2. MongoDB Collections & Models

### Users Collection
```json
{
  "_id": ObjectId,
  "email": String (unique),
  "password": String (hashed),
  "firstName": String,
  "lastName": String,
  "phone": String,
  "role": String (enum: "user", "admin"),
  "addresses": [{
    "type": String (enum: "billing", "shipping"),
    "street": String,
    "city": String,
    "county": String,
    "postalCode": String,
    "country": String,
    "isDefault": Boolean
  }],
  "createdAt": DateTime,
  "updatedAt": DateTime
}
```

### Products Collection
```json
{
  "_id": ObjectId,
  "name": String,
  "slug": String (unique),
  "description": String,
  "price": Number,
  "oldPrice": Number (optional),
  "categoryId": ObjectId (ref: Categories),
  "category": String,
  "categorySlug": String,
  "brand": String,
  "images": [String],
  "inStock": Boolean,
  "stockQuantity": Number,
  "rating": Number,
  "reviewsCount": Number,
  "features": [String],
  "specifications": Object,
  "createdAt": DateTime,
  "updatedAt": DateTime
}
```

### Categories Collection
```json
{
  "_id": ObjectId,
  "name": String,
  "slug": String (unique),
  "icon": String,
  "productsCount": Number,
  "createdAt": DateTime,
  "updatedAt": DateTime
}
```

### Cart Collection
```json
{
  "_id": ObjectId,
  "userId": ObjectId (ref: Users),
  "items": [{
    "productId": ObjectId (ref: Products),
    "quantity": Number,
    "price": Number,
    "addedAt": DateTime
  }],
  "updatedAt": DateTime
}
```

### Wishlist Collection
```json
{
  "_id": ObjectId,
  "userId": ObjectId (ref: Users),
  "products": [ObjectId] (ref: Products),
  "updatedAt": DateTime
}
```

### Orders Collection
```json
{
  "_id": ObjectId,
  "userId": ObjectId (ref: Users),
  "orderNumber": String (unique),
  "items": [{
    "productId": ObjectId (ref: Products),
    "productName": String,
    "productImage": String,
    "quantity": Number,
    "price": Number,
    "subtotal": Number
  }],
  "subtotal": Number,
  "shipping": Number,
  "total": Number,
  "status": String (enum: "pending", "processing", "paid", "shipped", "delivered", "cancelled"),
  "paymentStatus": String (enum: "pending", "paid", "failed"),
  "paymentMethod": String,
  "paymentId": String,
  "shippingAddress": Object,
  "billingAddress": Object,
  "createdAt": DateTime,
  "updatedAt": DateTime
}
```

### Reviews Collection
```json
{
  "_id": ObjectId,
  "productId": ObjectId (ref: Products),
  "userId": ObjectId (ref: Users),
  "userName": String,
  "rating": Number (1-5),
  "comment": String,
  "createdAt": DateTime,
  "updatedAt": DateTime
}
```

## 3. Mock Data to Replace

### From mockData.js:
1. **categories** → Will be fetched from `/api/categories`
2. **products** → Will be fetched from `/api/products`
3. **reviews** → Will be fetched from `/api/reviews/product/:productId`
4. **brands** → Will be extracted from products' brand field

### Files to Update:
1. **HomePage.jsx**:
   - Replace `import { categories, featuredProducts, newArrivals, saleProducts }` with API calls
   - Add `useEffect` to fetch data from backend
   - Add loading states

2. **CatalogPage.jsx**:
   - Replace `import { products, categories, brands }` with API calls
   - Implement server-side filtering
   - Add pagination

3. **ProductPage.jsx**:
   - Fetch product by slug from `/api/products/slug/:slug`
   - Fetch reviews from `/api/reviews/product/:productId`
   - Implement add to cart functionality

4. **CartPage.jsx**:
   - Connect to `/api/cart` endpoints
   - Implement real cart operations (add, remove, update)

5. **Navbar.jsx**:
   - Connect cart count to real cart data
   - Add authentication state management

## 4. Frontend-Backend Integration Plan

### Step 1: Setup Backend Infrastructure
- Create all MongoDB models
- Setup JWT authentication
- Create middleware for auth protection

### Step 2: Implement Core APIs
- Authentication endpoints
- Products CRUD
- Categories CRUD

### Step 3: Implement Shopping Features
- Cart management
- Wishlist management
- Reviews system

### Step 4: Implement Orders & Payment
- Order creation
- Netopia Payments integration
- Payment callbacks

### Step 5: Frontend Integration
- Create API service layer (`/frontend/src/services/api.js`)
- Add authentication context
- Add cart context
- Replace all mock data with API calls
- Add loading states and error handling

### Step 6: Admin Panel
- Create admin dashboard
- Product management interface
- Order management interface
- Bulk import/export

## 5. Authentication Flow

### Registration:
1. User fills registration form
2. Frontend sends POST to `/api/auth/register`
3. Backend creates user (hashed password)
4. Returns JWT token
5. Frontend stores token in localStorage
6. Redirects to homepage

### Login:
1. User enters credentials
2. Frontend sends POST to `/api/auth/login`
3. Backend verifies credentials
4. Returns JWT token + user info
5. Frontend stores token and user data
6. Updates UI with logged-in state

### Protected Routes:
- Frontend checks for token before rendering
- Sends token in Authorization header: `Bearer <token>`
- Backend middleware verifies token
- Returns 401 if invalid/expired

## 6. Payment Integration (Netopia)

### Flow:
1. User completes checkout form
2. Frontend creates order via POST `/api/orders/create`
3. Backend creates order with "pending" status
4. Backend initiates Netopia payment via POST `/api/payment/initiate`
5. Backend returns payment URL
6. Frontend redirects user to Netopia payment page
7. User completes payment
8. Netopia sends IPN callback to `/api/payment/callback`
9. Backend verifies signature and updates order status
10. User is redirected back with payment status

## 7. Environment Variables Required

### Backend (.env):
```
MONGO_URL=<existing>
DB_NAME=incort_ro
JWT_SECRET=<generate-random-secret>
JWT_EXPIRE=7d
NETOPIA_POS_SIGNATURE=<from-netopia-dashboard>
NETOPIA_API_KEY=<from-netopia-dashboard>
NETOPIA_SANDBOX=true
FRONTEND_URL=<react-app-url>
```

### Frontend (.env):
```
REACT_APP_BACKEND_URL=<existing>
```

## 8. Next Implementation Steps

1. ✅ Frontend with mock data (COMPLETED)
2. Create backend models and schemas
3. Implement authentication system
4. Implement product & category APIs
5. Implement cart & wishlist APIs
6. Implement orders API
7. Integrate Netopia Payments
8. Create admin panel
9. Replace frontend mock data with API calls
10. Testing and bug fixes
