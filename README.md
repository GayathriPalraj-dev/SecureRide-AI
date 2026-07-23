# 🚗 SecureRide AI

<p align="center">

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![License](https://img.shields.io/badge/License-MIT-blue)

</p>

A **full-stack MERN Car Booking Platform** built using **React, Node.js, Express.js, and MongoDB**. SecureRide AI enables users to browse cars, make bookings, manage reservations, and provides administrators with tools to manage vehicles, bookings, and users.

This project demonstrates modern **full-stack software engineering practices**, including authentication, role-based authorization, RESTful APIs, security middleware, and responsive UI development.

---

# ✨ Features

### 👤 User Features

- User Registration & Login
- JWT Authentication
- Browse Available Cars
- Search & Filter Cars
- View Car Details
- Book a Car
- Booking History
- User Profile Management

### 👨‍💼 Admin Features

- Dashboard
- Manage Cars
- Manage Users
- Manage Bookings

### 🔒 Security Features

- JWT Authentication
- Password Hashing (bcrypt)
- Helmet Security Headers
- CORS Protection
- Rate Limiting
- Protected Routes
- Admin Authorization

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- React Router
- Context API
- CSS

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Security

- JWT
- bcrypt
- Helmet
- CORS
- Express Rate Limiter

## Logging

- Winston
- Morgan

---

# 🏗️ System Architecture

```
React Frontend
        │
 REST API (Axios)
        │
Express.js Backend
        │
 Authentication Middleware
        │
Business Logic
        │
MongoDB Database
```

---

# 📂 Project Structure

```
SecureRide-AI
│
├── backend
│   ├── config
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env.example
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   └── App.jsx
│   ├── .env.example
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/GayathriPalraj-dev/SecureRide-AI.git
cd SecureRide-AI
```

---

# 🔐 Environment Setup

## Backend

Create a `.env` file inside the `backend` folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
CLIENT_URL=http://localhost:5173
```

## Frontend

Create a `.env` file inside the `frontend` folder.

Example:

```env
VITE_API_URL=http://localhost:5000/api
```

---

# ⚙️ Installation

## Backend

```bash
cd backend
npm install
npm run seed
npm run dev
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# 🌐 Application URLs

| Service | URL |
|---------|------|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

---

# 📸 Screenshots

> Add screenshots here after deployment.

Example:

```
screenshots/
    home.png
    login.png
    dashboard.png
    booking.png
```

---

# 🔑 Demo Credentials

### Admin

```
Email:
admin@secureride.ai

Password:
Admin123!
```

---

# 📌 REST API

### Authentication

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
```

### Cars

```
GET    /api/cars
POST   /api/cars
PUT    /api/cars/:id
DELETE /api/cars/:id
```

### Bookings

```
GET    /api/bookings
POST   /api/bookings
PATCH  /api/bookings/:id/cancel
```

### Users

```
GET    /api/users
PATCH  /api/users/profile
PATCH  /api/users/:id/role
DELETE /api/users/:id
```

---

# 🌟 Future Enhancements

- Email Verification
- Forgot Password
- Google Authentication
- Online Payments
- Booking Notifications
- Docker Support
- CI/CD Pipeline
- Swagger API Documentation
- Unit Testing
- Redis Caching

---

# 📈 Future Production Improvements

- Controller-Service Architecture
- Request Validation
- Pagination
- Database Indexing
- Monitoring & Logging
- Horizontal Scaling
- Microservice Migration (if required)

---

# 👩‍💻 Author

**Gayathri Palraj**

- 🎓 BE Computer Science & Engineering
- 💻 MERN Stack Developer
- 📍 Chennai, Tamil Nadu

### GitHub

https://github.com/GayathriPalraj-dev

### LinkedIn

https://linkedin.com/in/gayathri-palraj

---

# ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

---

## 📄 License

This project is licensed under the MIT License.