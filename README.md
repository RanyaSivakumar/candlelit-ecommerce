
# CandleLit – Ecommerce Website

A full-stack ecommerce web application developed for CandleLit, a luxury scented candle brand. The application allows customers to explore fragrances, discover personalised candle recommendations, create gift sets and submit orders. It also provides an administrative portal for managing products and customer orders.

## 1. Project Features

### Customer Website

- Responsive homepage and product catalogue.
- Browse 15 scented candle products.
- Search products by name, category and fragrance notes.
- Filter products by fragrance family, candle type, intensity, mood, room and wax type.
- Sort products by price and name.
- Quick-view product details.
- Add products to the shopping bag.
- Update quantities and remove cart items.
- Personalised Scent Finder.
- Customised gift set builder.
- Birthday, Anniversary, Thank You and Just Because gifting occasions.
- Standard packaging (free) and premium packaging (LKR 750 per gift set).
- Customer checkout and order confirmation.
- Guest checkout without customer registration.

### Admin Portal

- Administrator login and logout.
- JWT-based authentication.
- Admin dashboard with order and product summaries.
- View all products and their availability.
- Add new products.
- Edit existing product information and prices.
- Deactivate and reactivate products.
- View customer orders and order details.
- Search and filter orders.
- Update order statuses.

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Frontend tooling | Vite |
| Routing | React Router |
| Backend | Node.js |
| API framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password hashing | bcryptjs |
| Cross-origin requests | CORS |
| Styling | CSS |

## 3. Project Structure

```text
CandleLit-Ecommerce/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── seeds/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   └── package.json
│
├── README.md
├── Project Proposal.docx
└── Project Proposal.pdf
```

## 4. Installation and Setup

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/RanyaSivakumar/candlelit-ecommerce.git
cd candlelit-ecommerce
```

### Step 2: Set Up the Backend

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```


Create your local environment file from the example template:

```bash
copy .env.example .env
```

Open the newly created `.env` file and configure the following variables:

```env
PORT=5000
CLIENT_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

JWT_SECRET=your_generated_jwt_secret
```

Replace the placeholders with your own configuration values.

Never commit the actual `.env` file or share database credentials and authentication secrets. The `.env.example` file is safe to share because it contains placeholders only.


### Step 3: Populate the Database

Run the product seeding script:

```bash
node src/seeds/seedProducts.js
```

This inserts the initial 15 candle products into MongoDB.

Create the administrator account:

```bash
node src/seeds/seedAdmin.js
```

The administrator password must contain at least 12 characters. It is hashed before being stored in MongoDB.

### Step 4: Start the Backend Server

```bash
npm run dev
```

Backend URL:

http://localhost:5000

Health check:

http://localhost:5000/api/health

### Step 5: Set Up the Frontend

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## 5. Application Routes

### Customer Website

| Route | Description |
|---|---|
| `/` | Homepage |
| `/shop` | Product catalogue |
| `/scent-finder` | Personalised fragrance recommendations |
| `/gifting` | Customised gift builder |
| `/checkout` | Customer checkout |

### Admin Portal

| Route | Description |
|---|---|
| `/admin/login` | Administrator login |
| `/admin` | Admin dashboard |
| `/admin/products` | Product management |
| `/admin/orders` | Order management |

Customers can browse products and place orders without registering.

## 6. Backend API Endpoints

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend availability |

### Product APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/products` | Public | Retrieve active products |
| GET | `/api/products/admin` | Admin | Retrieve all products |
| POST | `/api/products` | Admin | Add a product |
| PUT | `/api/products/:id` | Admin | Update a product |
| DELETE | `/api/products/:id` | Admin | Deactivate a product |

### Order APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/orders` | Public | Submit a customer order |
| GET | `/api/orders` | Admin | Retrieve all orders |
| GET | `/api/orders/:id` | Admin | Retrieve an individual order |
| PATCH | `/api/orders/:id/status` | Admin | Update order status |

### Authentication API

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Authenticate administrator |

Administrative API requests require a valid JWT token in the Authorization header:

```text
Authorization: Bearer <token>
```

## 7. Scent Finder Algorithm

The Scent Finder uses a weighted rule-based recommendation algorithm based on four customer preferences.

| Preference | Weight |
|---|---:|
| Fragrance family | 4 |
| Mood | 3 |
| Intensity | 2 |
| Room | 1 |

Each candle receives a score based on matching customer preferences. The system ranks the products by their total scores and recommends the top three candles.

The algorithm uses product information retrieved from MongoDB.

## 8. Order Processing and Packaging

- Product prices are retrieved from MongoDB during order submission.
- The backend calculates the final order subtotal.
- Standard gift packaging is free.
- Premium gift packaging costs LKR 750 per gift set.
- Gift sets preserve the selected candles, occasion, recipient name and personal message.
- Customer orders are saved in MongoDB with an initial Pending status.
- No online payment gateway is integrated. Payment arrangements are confirmed separately.

## 9. Database Models

### Product

Stores product information, including:

- Product ID and name
- Category and candle type
- Fragrance family and notes
- Intensity, mood and room
- Wax type and price
- Product image and badge
- Atmosphere assignments
- Active/inactive status

### Order

Stores:

- Customer and delivery information
- Ordered products and quantities
- Gift set information
- Packaging selection and cost
- Order subtotal
- Order status
- Creation and update timestamps

### Admin

Stores administrator email addresses and hashed passwords.

## 10. Important Notes

- The application uses MongoDB Atlas for database storage.
- Product and order management APIs require administrator authentication.
- Customer product browsing and checkout do not require authentication.
- Online payments, customer registration and order tracking are not included in the current project scope.
- The project is developed as an academic demonstration application. Additional production-level security and deployment configuration would be required before public commercial use.

## 11. Author

**Project:** CandleLit Ecommerce Website

**Developer:** Ranya Sivakumar

**Repository:** https://github.com/RanyaSivakumar/candlelit-ecommerce
