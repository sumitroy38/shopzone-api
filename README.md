# shopzone-api : Backend for ShopZone

> Node.js + Express + MySQL REST API

This is the backend server for the **ShopZone** e-commerce project. It handles user authentication, product data, and contact form submissions.

---

## 🔗 This is Part of a Two-Repo Project

| Repo | Role | Link |
|---|---|---|
| **ShopZone** | React Frontend | [github.com/sumitroy38/ShopZone](https://github.com/sumitroy38/ShopZone) |
| **shopzone-api** (this repo) | Node.js Backend | [github.com/sumitroy38/shopzone-api](https://github.com/sumitroy38/shopzone-api) |

---

## Tech Stack

| What | Why |
|---|---|
| Node.js + Express | REST API server |
| MySQL | Relational database |
| JWT (jsonwebtoken) | Authentication tokens |
| bcryptjs | Password hashing |
| Nodemailer | Contact form emails |
| dotenv | Environment config |
| cors | Cross-origin requests |

---

## Project Structure

```
shopzone-api/
├── config/
│   └── db.js               # MySQL connection
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   └── contactController.js
├── middleware/
│   └── authMiddleware.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   └── contactRoutes.js
├── .env                    # Environment variables (not committed)
├── .env.example            # Template for .env
├── server.js
└── package.json
```

---

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login and get JWT token | No |
| GET | `/api/products` | Get all products | No |
| GET | `/api/products/:id` | Get single product | No |
| POST | `/api/contact` | Send contact message | No |

---

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/sumitroy38/shopzone-api.git
cd shopzone-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up the database

Run this SQL in your MySQL client:
```sql
CREATE DATABASE eshop;
USE eshop;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  price DECIMAL(10,2),
  description TEXT,
  category VARCHAR(50),
  image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Configure environment variables

Create a `.env` file based on `.env.example`:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=eshop
JWT_SECRET=your_secret_key
EMAIL_USER=your@gmail.com
EMAIL_PASS=yourpassword
```

### 5. Start the server
```bash
npm run dev     # Development (with nodemon)
npm start       # Production
```

Server runs at `http://localhost:5000`.

---

## Connecting to the Frontend

The frontend repo ([ShopZone](https://github.com/sumitroy38/ShopZone)) currently uses mock data.
To connect both, replace the mock calls in `LoginPage.js`, `RegisterPage.js`, and `ProductPage.js` with real `fetch()` or `axios` calls pointing to `http://localhost:5000/api`.

---

## Author

**Sumit** · [@sumitroy38](https://github.com/sumitroy38)

---

## License

MIT
