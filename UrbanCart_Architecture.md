# UrbanCart — System Architecture & Design

> **Cross-Platform E-Commerce Application**
> React Native (Expo SDK 52) | Node.js + Express | PostgreSQL

---

## Tech Stack

| Layer              | Technology                  | Purpose                          |
|--------------------|-----------------------------|----------------------------------|
| Mobile UI          | React Native + Expo SDK 52  | Cross-platform UI rendering      |
| Navigation         | React Navigation 7.x        | Stack-based screen routing       |
| State Management   | React Context API            | Global state (Auth, Cart, Orders)|
| API Server         | Node.js 24 + Express.js     | RESTful API endpoints            |
| Authentication     | JWT + bcrypt                 | Stateless auth, password hashing |
| Database           | PostgreSQL 16                | Relational data persistence      |
| Product Images     | DummyJSON CDN                | Real product imagery             |
| Build & Deploy     | Expo EAS                     | Build pipeline & OTA updates     |

---

## N-Tier Layered Architecture

```
┌─────────────────────────────────────────────────────┐
│              PRESENTATION LAYER                      │
│         React Native + Expo SDK 52                   │
│                                                      │
│  LoginScreen   RegisterScreen   DashboardScreen      │
│  ProductDetailScreen   CartScreen   OrdersScreen     │
│  AppNavigator          AddressModal                  │
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│            BUSINESS LOGIC LAYER                      │
│       Express.js Routes + Context Providers          │
│                                                      │
│  AuthContext    CartContext    OrderContext            │
│  AuthService    ProductService                       │
│  CartService    OrderService                         │
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│             DATA ACCESS LAYER                        │
│           Repositories / Models                      │
│                                                      │
│  UserRepository      ProductRepository               │
│  CartRepository      OrderRepository                 │
│  auth.js middleware                                   │
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│               DATA LAYER                             │
│              PostgreSQL 16                           │
│                                                      │
│  users  products  categories  carts  cart_items       │
│  orders  order_items  reviews                        │
└─────────────────────────────────────────────────────┘
```

**Dependency flow: Top → Bottom (unidirectional)**

---

## Frontend Package Structure

```
ECommerceApp/
├── App.js                          # Root — AuthProvider > CartProvider > OrderProvider
├── src/
│   ├── context/
│   │   ├── AuthContext.js          # Login, Register, Logout, Session
│   │   ├── CartContext.js          # Add, Remove, Update, Total, Clear
│   │   └── OrderContext.js         # Place Order, Order History
│   ├── screens/
│   │   ├── LoginScreen.js          # Authentication entry point
│   │   ├── RegisterScreen.js       # New user registration
│   │   ├── DashboardScreen.js      # Product grid, Search, Categories, Address
│   │   ├── ProductDetailScreen.js  # Product info, Ratings, Add to Cart
│   │   ├── CartScreen.js           # Cart management, Checkout, Order placement
│   │   └── OrdersScreen.js         # Order history with status tracking
│   ├── navigation/
│   │   └── AppNavigator.js         # Conditional routing (Auth / Main stack)
│   └── data/
│       └── products.js             # 12 products, 4 categories
```

---

## State Management — Context API

```
AuthProvider
  └── CartProvider
        └── OrderProvider
              └── NavigationContainer
                    └── AppNavigator
                          ├── [Unauthenticated] Login / Register
                          └── [Authenticated]   Dashboard / ProductDetail / Cart / Orders
```

| Context      | State             | Key Functions                              |
|--------------|-------------------|--------------------------------------------|
| AuthContext  | user, token       | login(), register(), logout()              |
| CartContext  | cartItems[]       | addToCart(), removeFromCart(), updateQuantity(), getCartTotal(), clearCart() |
| OrderContext | orders[]          | addOrder(), orders list                    |

---

## ER Model — 7 Entities

```
┌──────────┐       ┌────────────┐       ┌──────────┐
│   User   │1────N│   Order    │1────N│ OrderItem │
│          │       │            │       │           │
│ user_id  │       │ order_id   │       │ order_item_id │
│ email    │       │ user_id(FK)│       │ order_id(FK)  │
│ password │       │ total_amt  │       │ product_id(FK)│
│ name     │       │ status     │       │ quantity      │
│ address  │       │ order_date │       │ unit_price    │
└────┬─────┘       └────────────┘       └──────┬────┘
     │                                         │
     │1                                        │N
     │                                         │
     ▼N                                        ▼1
┌──────────┐       ┌────────────┐       ┌──────────┐
│   Cart   │1────N│  CartItem  │N────1│ Product  │
│          │       │            │       │           │
│ cart_id  │       │ cart_item_id│      │ product_id│
│ user_id  │       │ cart_id(FK)│       │ name      │
│          │       │ product_id │       │ price     │
└──────────┘       │ quantity   │       │ discount  │
                   └────────────┘       │ stock     │
     ┌──────────┐                       │ rating    │
     │ Category │1────────────────N│ category_id│
     │          │                       └─────┬─────┘
     │ cat_id   │                             │1
     │ name     │                             │
     └──────────┘                             ▼N
                                        ┌──────────┐
     ┌──────────┐                       │  Review  │
     │   User   │1────────────────N│          │
     └──────────┘                       │ rating   │
                                        │ comment  │
                                        └──────────┘
```

### Key Constraints

| Constraint                          | Purpose                                    |
|-------------------------------------|--------------------------------------------|
| UNIQUE(cart_id, product_id)         | No duplicate products in a cart            |
| UNIQUE(user_id, product_id) Review  | One review per user per product            |
| CHECK(quantity > 0)                 | Positive quantities only                   |
| CHECK(rating >= 1 AND rating <= 5)  | Valid star rating range                    |
| ON DELETE CASCADE (cart → items)    | Auto-cleanup of child records              |
| FK constraints on all relationships | Referential integrity                      |

### Performance Indexes

- `product.name` — Search functionality
- `product.category_id` — Category filtering
- `user.email` — Login lookups
- `order.order_date` — Order history sorting

---

## REST API Design

| Method | Endpoint              | Description                    | Auth |
|--------|-----------------------|--------------------------------|------|
| POST   | /api/auth/register    | Register new user              | No   |
| POST   | /api/auth/login       | Authenticate, return JWT       | No   |
| GET    | /api/products         | List products (search/filter)  | No   |
| GET    | /api/products/:id     | Get single product details     | No   |
| GET    | /api/cart             | Retrieve user's cart           | Yes  |
| POST   | /api/cart/add         | Add product to cart            | Yes  |
| PUT    | /api/cart/update      | Update cart item quantity       | Yes  |
| DELETE | /api/cart/remove/:id  | Remove item from cart          | Yes  |
| POST   | /api/orders           | Place a new order              | Yes  |

---

## Cross-Platform: Native vs React Native

| Factor           | Native                        | React Native                   |
|------------------|-------------------------------|--------------------------------|
| Codebase         | Separate (Swift + Kotlin)     | Single shared JavaScript       |
| Dev Time         | 2x effort (parallel teams)    | Write once, deploy everywhere  |
| Dev Cost         | Higher (multiple teams)       | Lower (one team, one language) |
| Maintenance      | Update each platform          | Single update for all          |
| Performance      | Best (direct native APIs)     | Near-native (JSI, no bridge)   |
| UI               | Platform-specific             | Consistent + native feel       |

---

## Application Screens

| #  | Screen           | Key Features                                               |
|----|------------------|------------------------------------------------------------|
| 1  | Login            | Email/password auth, JWT token, gold Sign In button        |
| 2  | Register         | Name, email, password with validation                      |
| 3  | Dashboard        | Product grid, search, categories, address management       |
| 4  | Product Detail   | Image, ratings, pricing, discount, stock, Add to Cart      |
| 5  | Cart             | Quantity controls, subtotal, checkout with Modal dialogs    |
| 6  | Order History    | Order cards with status badge, item breakdown, totals      |

---

## Separation of Concerns

| Concern            | Handled By                      | Isolation                          |
|--------------------|---------------------------------|------------------------------------|
| UI Rendering       | Screen components               | Self-contained React components    |
| Authentication     | AuthContext + backend routes    | Dedicated provider + JWT middleware|
| Cart Management    | CartContext                     | Isolated add/remove/update/total   |
| Order Management   | OrderContext                    | Separate order tracking context    |
| Navigation         | AppNavigator                    | Centralized routing config         |
| Data Persistence   | PostgreSQL + repositories       | SQL schema with FK constraints     |
| Styling            | StyleSheet.create() per screen  | Co-located styles, no leaks        |

---

## Future Scope

- Payment Gateway — Razorpay / Stripe integration
- Push Notifications — Firebase Cloud Messaging (FCM)
- Full-Text Search — Elasticsearch with typo tolerance
- User Reviews & Ratings — Rate purchased products
- Admin Dashboard — Web-based product/order management
- Wishlist — Save products for later
- Real-Time Order Tracking — Live delivery status
- Recommendation Engine — ML-based "Customers also bought"
