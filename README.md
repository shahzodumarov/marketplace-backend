# Marketplace API — NestJS Backend

## Tech Stack
- **Framework**: NestJS + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: JWT (Bearer Token)
- **Docs**: Swagger UI

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start PostgreSQL (Docker)
docker-compose up postgres -d

# 3. Setup .env
cp .env.example .env

# 4. Run migrations
npx prisma migrate dev --name init

# 5. Seed database (superadmin + categories)
npx ts-node prisma/seed.ts

# 6. Start dev server
npm run start:dev
```

## API Documentation
Swagger: http://localhost:3000/api/docs

## Default Login
- **Username**: superadmin
- **Password**: admin123

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/v1/auth/admin/login | Admin login |
| POST | /api/v1/auth/seller/register | Seller register |
| POST | /api/v1/auth/seller/login | Seller login |
| POST | /api/v1/auth/customer/register | Customer register |
| POST | /api/v1/auth/customer/login | Customer login |

### Products (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/v1/products | All products (filter by category_id) |
| GET | /api/v1/products/:id | Product detail |
| GET | /api/v1/categories | All categories |

### Seller (JWT required, role: SELLER)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/v1/sellers/profile | My profile |
| PUT | /api/v1/sellers/profile | Update profile |
| GET | /api/v1/products/my | My products |
| POST | /api/v1/products | Create product |
| PUT | /api/v1/products/:id | Update product |
| DELETE | /api/v1/products/:id | Delete product |
| POST | /api/v1/products/:id/images | Add product image |
| GET | /api/v1/sellers/orders | My product orders |
| GET | /api/v1/sellers/stats | My statistics |

### Customer (JWT required, role: CUSTOMER)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/v1/customers/profile | My profile |
| PUT | /api/v1/customers/profile | Update profile |
| GET | /api/v1/customers/cards | My cards |
| POST | /api/v1/customers/cards | Add card |
| DELETE | /api/v1/customers/cards/:id | Remove card |
| POST | /api/v1/orders | Create order |
| GET | /api/v1/orders/my | My orders |
| PUT | /api/v1/orders/:id/cancel | Cancel order |
| POST | /api/v1/payments | Create payment |

### Admin (JWT required, role: ADMIN/SUPER_ADMIN)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/v1/admin/dashboard | Dashboard stats |
| GET | /api/v1/sellers | All sellers |
| PUT | /api/v1/sellers/:id/activate | Approve seller |
| PUT | /api/v1/sellers/:id/deactivate | Deactivate seller |
| GET | /api/v1/customers | All customers |
| GET | /api/v1/orders | All orders |
| PUT | /api/v1/orders/:id/status | Update order status |
| GET | /api/v1/payments | All payments |
| POST | /api/v1/categories | Create category |
| PUT | /api/v1/categories/:id | Update category |
| DELETE | /api/v1/categories/:id | Delete category |

## Project Structure
```
src/
├── auth/          # JWT Auth (Admin, Seller, Customer)
├── admin/         # Admin module
├── seller/        # Seller module
├── customer/      # Customer module
├── product/       # Product CRUD + image upload
├── category/      # Category CRUD
├── order/         # Order management
├── payment/       # Payment management
├── prisma/        # Prisma service (global)
└── common/        # Guards, Decorators, Filters, Enums
```
