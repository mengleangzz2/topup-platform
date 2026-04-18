# ⚡ TopUp Platform

A production-ready, self-hosted digital top-up / e-commerce platform built for scale. Supports game top-ups, gift cards, subscriptions, and any digital product — with ABA PayWay payment integration.

---

## 📁 Project Structure

```
topup-platform/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js     # Sequelize + MySQL connection
│   │   │   ├── migrate.js      # Run DB migrations
│   │   │   └── seed.js         # Seed admin + sample products
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── orderController.js
│   │   │   └── paymentController.js
│   │   ├── middleware/
│   │   │   ├── auth.js         # JWT middleware
│   │   │   ├── validate.js     # express-validator
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Order.js
│   │   │   ├── Transaction.js
│   │   │   └── index.js        # Associations
│   │   ├── routes/
│   │   │   └── index.js        # All routes
│   │   ├── services/
│   │   │   └── paymentService.js  # ABA PayWay integration
│   │   ├── utils/
│   │   │   ├── logger.js       # Winston logger
│   │   │   └── response.js     # Consistent API responses
│   │   └── server.js           # Express app entrypoint
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── frontend/                   # Next.js 14 App Router
│   ├── app/
│   │   ├── layout.js           # Root layout + fonts
│   │   ├── globals.css         # Tailwind + design system
│   │   ├── page.js             # Homepage
│   │   ├── shop/page.js        # Product listing
│   │   ├── product/[slug]/page.js   # Product detail
│   │   ├── cart/page.js        # Shopping cart
│   │   ├── checkout/
│   │   │   ├── page.js         # Checkout form
│   │   │   └── demo-payment/page.js  # Demo payment page
│   │   ├── order-status/page.js    # Post-payment status
│   │   └── admin/
│   │       ├── layout.js       # Admin sidebar layout
│   │       ├── login/page.js   # Admin login
│   │       ├── dashboard/page.js   # Stats & recent orders
│   │       ├── products/page.js    # Product CRUD
│   │       └── orders/page.js      # Order management
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx      # Public navbar with cart
│   │   │   └── Footer.jsx
│   │   └── shop/
│   │       └── ProductCard.jsx
│   ├── lib/
│   │   ├── api.js              # Axios API client
│   │   ├── cartStore.js        # Zustand cart state
│   │   └── adminStore.js       # Zustand admin auth
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── nginx/
│   └── nginx.conf              # Reverse proxy config
├── docker-compose.yml          # Full-stack Docker setup
├── ecosystem.config.js         # PM2 process manager
├── .env.example                # Root env template
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 20+
- MySQL 8.0+
- Git

### Step 1 — Clone & Configure

```bash
git clone https://github.com/yourname/topup-platform.git
cd topup-platform

# Backend environment
cp backend/.env.example backend/.env
nano backend/.env   # Fill in your MySQL credentials + JWT secret

# Frontend environment
cp frontend/.env.example frontend/.env.local
```

### Step 2 — Install Dependencies

```bash
# Backend
cd backend && npm install
cd ..

# Frontend
cd frontend && npm install
cd ..
```

### Step 3 — Database Setup

```bash
# Make sure MySQL is running, then:
cd backend

# Run migrations (creates tables)
npm run migrate

# Seed admin user + sample products
npm run seed
```

### Step 4 — Start Development Servers

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm run dev
```

**URLs:**
- 🛒 Shop: http://localhost:3000
- 🔧 Admin: http://localhost:3000/admin/login
- 🔌 API: http://localhost:5000/api
- ❤️ Health: http://localhost:5000/api/health

**Default Admin Login:**
- Email: `admin@topupplatform.com`
- Password: `Admin@123456`
- ⚠️ Change this immediately!

---

## 🐳 Docker Deployment

### Step 1 — Configure Environment

```bash
cp .env.example .env
nano .env   # Fill in all values
```

### Step 2 — Build & Start

```bash
# Build and start all services
docker compose up -d --build

# View logs
docker compose logs -f

# Seed the database (first run only)
docker compose exec backend node src/config/seed.js
```

### Step 3 — SSL / HTTPS

Use Certbot for free SSL:
```bash
apt install certbot
certbot certonly --standalone -d yourdomain.com

# Certs will be at:
# /etc/letsencrypt/live/yourdomain.com/fullchain.pem
# /etc/letsencrypt/live/yourdomain.com/privkey.pem

# Copy to nginx ssl folder
mkdir -p nginx/ssl
cp /etc/letsencrypt/live/yourdomain.com/fullchain.pem nginx/ssl/
cp /etc/letsencrypt/live/yourdomain.com/privkey.pem nginx/ssl/

# Restart nginx
docker compose restart nginx
```

---

## 🖥️ VPS Deployment (Without Docker — PM2)

### Step 1 — Server Setup (Ubuntu 22.04)

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install MySQL
sudo apt install -y mysql-server
sudo mysql_secure_installation

# Install PM2 and Nginx
sudo npm install -g pm2
sudo apt install -y nginx
```

### Step 2 — MySQL Setup

```sql
sudo mysql -u root -p
CREATE DATABASE topup_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'topup_user'@'localhost' IDENTIFIED BY 'your_strong_password';
GRANT ALL PRIVILEGES ON topup_platform.* TO 'topup_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Step 3 — App Deployment

```bash
# Clone to server
git clone https://github.com/yourname/topup-platform.git /var/www/topup-platform
cd /var/www/topup-platform

# Configure envs
cp backend/.env.example backend/.env && nano backend/.env
cp frontend/.env.example frontend/.env.local && nano frontend/.env.local

# Install & build
cd backend && npm install --production && cd ..
cd frontend && npm install && npm run build && cd ..

# Database setup
cd backend
npm run migrate
npm run seed
cd ..
```

### Step 4 — Start with PM2

```bash
# Start all services
pm2 start ecosystem.config.js --env production

# Save PM2 process list (survives reboots)
pm2 save

# Set PM2 to start on boot
pm2 startup
# Follow the command it prints

# Monitor
pm2 status
pm2 logs
pm2 monit
```

### Step 5 — Nginx Config (VPS without Docker)

```bash
sudo nano /etc/nginx/sites-available/topup-platform
```

Paste:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/topup-platform /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# Install SSL
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🔌 API Documentation

**Base URL:** `https://yourdomain.com/api`

All responses follow this format:
```json
{
  "success": true,
  "message": "...",
  "data": { ... },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Auth Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/login` | ❌ | Login and receive JWT |
| POST | `/auth/register` | ❌ | Customer self-registration |
| GET | `/auth/me` | ✅ | Get current user profile |
| PUT | `/auth/profile` | ✅ | Update profile |

**POST /auth/login**
```json
// Request
{ "email": "admin@example.com", "password": "Admin@123456" }

// Response
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": { "id": "uuid", "email": "...", "role": "admin" },
    "expiresIn": "7d"
  }
}
```

---

### Product Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/products` | ❌ | List products (with filters) |
| GET | `/products/:slug` | ❌ | Get single product |
| GET | `/products/categories` | ❌ | Get all categories |
| GET | `/admin/products` | 🔐 Admin | List all products |
| POST | `/admin/products` | 🔐 Admin | Create product |
| PUT | `/admin/products/:id` | 🔐 Admin | Update product |
| DELETE | `/admin/products/:id` | 🔐 Admin | Deactivate product |

**GET /products query params:**
- `category` — filter by category (game, subscription, voucher, topup, utility)
- `featured` — `true` for featured only
- `search` — text search
- `sort` — field to sort by (sort_order, price, name, total_sold)
- `order` — ASC | DESC
- `page`, `limit` — pagination

---

### Order Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/orders/create-order` | ❌ | Create order + get checkout URL |
| GET | `/orders/:orderId` | ❌ | Get order status |
| GET | `/admin/orders` | 🔐 Admin | List all orders |
| GET | `/admin/orders/:id` | 🔐 Admin | Get order detail |
| PUT | `/admin/orders/:id/status` | 🔐 Admin | Update order status |

**POST /orders/create-order**
```json
// Request
{
  "items": [
    { "product_id": "uuid-here", "quantity": 1 }
  ],
  "customer_email": "customer@example.com",
  "customer_name": "John Doe",
  "customer_phone": "+855 12 345 678",
  "game_account_id": "123456789"  // Optional, for game top-ups
}

// Response
{
  "data": {
    "order_id": "uuid",
    "order_number": "TUP-ABC123-XYZ",
    "total_amount": "3.99",
    "checkout_url": "https://checkout.payway.com.kh/...",
    "transaction_ref": "TXN-AB12-1234567890",
    "is_demo": false
  }
}
```

---

### Payment Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/payment/callback` | ❌ Public | ABA PayWay webhook |
| GET | `/payment/callback` | ❌ Public | ABA PayWay redirect callback |
| POST | `/payment/demo-confirm` | ❌ Dev | Simulate payment result |

**POST /payment/demo-confirm** (development only)
```json
// Request
{
  "req_id": "TXN-AB12-1234567890",
  "order_id": "uuid",
  "success": true
}
```

---

### Admin Dashboard

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/admin/dashboard/stats` | 🔐 Admin | Revenue, order stats |

---

## 💳 Enabling Real ABA PayWay Payments

1. Register as a merchant at https://www.ababank.com/payway/
2. Get your `Merchant ID` and `API Key` from the dashboard
3. Update `.env`:
```env
PAYWAY_MERCHANT_ID=your_actual_merchant_id
PAYWAY_API_KEY=your_actual_api_key
PAYWAY_API_URL=https://checkout.payway.com.kh/api/payment-gateway/v1/payments/purchase
PAYMENT_CALLBACK_URL=https://yourdomain.com/api/payment/callback
```
4. Make sure your callback URL is publicly accessible (not localhost)
5. Register the callback URL in your PayWay merchant dashboard
6. The system will automatically switch from demo → live mode

---

## 🗄️ Database Schema

### users
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| email | VARCHAR 255 UNIQUE | |
| password | VARCHAR 255 | bcrypt hashed |
| first_name, last_name | VARCHAR | |
| role | ENUM(admin, customer) | |
| is_active | BOOLEAN | |

### products
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| name, slug | VARCHAR | slug is unique |
| category | ENUM | game, subscription, voucher, topup, utility |
| price, original_price | DECIMAL 10,2 | |
| stock | INT | -1 = unlimited |
| metadata | JSON | game_id, region, etc. |
| delivery_type | ENUM | instant, manual, api |

### orders
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| order_number | VARCHAR UNIQUE | e.g. TUP-ABC123-XYZ |
| customer_email, name, phone | VARCHAR | Guest checkout supported |
| items | JSON | Snapshot of ordered items |
| subtotal, total_amount | DECIMAL 10,2 | |
| status | ENUM | pending → paid → completed |
| payment_reference | VARCHAR | Gateway transaction ID |
| game_account_id | VARCHAR | For game top-ups |

### transactions
| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| order_id | UUID FK | |
| transaction_ref | VARCHAR UNIQUE | Our internal ref |
| gateway_transaction_id | VARCHAR | PayWay's ref |
| gateway | VARCHAR | aba_payway |
| status | ENUM | initiated → success/failed |
| gateway_response | JSON | Full raw response |

---

## 🔐 Security Checklist

- [x] JWT authentication for admin routes
- [x] bcrypt password hashing (rounds: 12)
- [x] Rate limiting on all API endpoints
- [x] Strict rate limiting on `/auth/login` (20 req/15min)
- [x] Order rate limiting (10 req/min)
- [x] CORS whitelist
- [x] Helmet.js security headers
- [x] Input validation on all endpoints (express-validator)
- [x] HMAC-SHA512 hash verification on payment callbacks
- [x] Environment variables for all secrets
- [x] SQL injection protection via Sequelize ORM
- [x] Graceful shutdown
- [ ] **TODO:** Add 2FA for admin login
- [ ] **TODO:** Add IP-based fraud detection

---

## 🔧 Common Commands

```bash
# Backend development
cd backend && npm run dev

# Frontend development  
cd frontend && npm run dev

# Run DB migrations
cd backend && npm run migrate

# Re-seed data
cd backend && npm run seed

# PM2 management
pm2 start ecosystem.config.js --env production
pm2 status
pm2 restart all
pm2 logs topup-backend
pm2 monit

# Docker management
docker compose up -d --build
docker compose logs -f backend
docker compose exec backend node src/config/seed.js
docker compose down
docker compose down -v  # ⚠️ Also deletes volumes/data

# Generate JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## 🛣️ Roadmap / Future Features

- [ ] Email notifications (order confirmation, delivery)
- [ ] Coupon / discount code system
- [ ] Inventory tracking with low-stock alerts
- [ ] Multiple payment gateway support (Stripe, PayPal)
- [ ] Customer account portal
- [ ] Automated top-up via game APIs
- [ ] Sales analytics dashboard with charts
- [ ] Mobile app (React Native)
- [ ] Multi-currency support
- [ ] Affiliate/referral system

---

## 📄 License

MIT License. Use freely for personal and commercial projects.

---

Built with ❤️ — Self-hosted, independent, scalable.
