# SecureRide AI

SecureRide AI is a responsive online car booking application built with React.js, Node.js, Express.js, and MongoDB. It includes user authentication, car browsing, search and filters, car booking, booking history, user profile management, and an admin dashboard for cars, bookings, and users.

## Features

- Responsive mobile-first design
- Hamburger menu on mobile
- User registration and login
- JWT authentication
- Protected user and admin routes
- Browse available cars
- Search and filter cars by brand, price, and type
- View car details
- Book a car with pickup and drop-off dates
- View booking history
- User profile page
- Admin add, edit, and delete cars
- Admin view all bookings
- Admin manage users
- MongoDB database integration
- REST API using Express.js
- Loading spinner and success/error messages
- Modern UI using the required color palette

## Tech Stack

- Frontend: React.js, Vite, React Router, Context API, CSS Grid/Flexbox
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Authentication: JWT, bcryptjs
- Security: Helmet, CORS, rate limiting
- Logging: Winston, Morgan
- Payment demo: Stripe route with local simulated payment when no Stripe key is configured

## Folder Structure

```text
SecureRide-AI/
  backend/
    config/
      db.js
      logger.js
    middleware/
      auth.js
    models/
      Booking.js
      Car.js
      User.js
    routes/
      authRoutes.js
      bookingRoutes.js
      carRoutes.js
      paymentRoutes.js
      userRoutes.js
    logs/
    .env.example
    package.json
    seed.js
    server.js
  frontend/
    src/
      components/
        AdminRoute.jsx
        CarCard.jsx
        Message.jsx
        Navbar.jsx
        ProtectedRoute.jsx
        Spinner.jsx
      context/
        AuthContext.jsx
      pages/
        AdminDashboard.jsx
        Bookings.jsx
        CarDetails.jsx
        Cars.jsx
        Home.jsx
        Login.jsx
        Profile.jsx
        Register.jsx
      api.js
      App.jsx
      main.jsx
      styles.css
    .env.example
    index.html
    package.json
```

## Component Breakdown

- `Navbar`: Responsive navigation with mobile hamburger menu
- `ProtectedRoute`: Restricts pages to logged-in users
- `AdminRoute`: Restricts pages to admin users
- `CarCard`: Reusable car listing card
- `Message`: Success/error/info message component
- `Spinner`: Loading spinner
- `AuthContext`: Stores user, token, login, register, and logout state
- `Home`: Landing page
- `Cars`: Car browsing page with brand, type, and price filters
- `CarDetails`: Car detail and booking page
- `Bookings`: User booking history page
- `Profile`: User profile page
- `AdminDashboard`: Admin cars, bookings, and users management

## Backend API Endpoints

### Auth

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user/admin |
| GET | `/api/auth/me` | Get logged-in user |

### Cars

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/cars` | Get available cars |
| GET | `/api/cars/:id` | Get car details |
| POST | `/api/cars` | Admin add car |
| PUT | `/api/cars/:id` | Admin update car |
| DELETE | `/api/cars/:id` | Admin delete car |

### Bookings

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/bookings/my` | User booking history |
| GET | `/api/bookings` | Admin view all bookings |
| POST | `/api/bookings` | Create booking |
| PATCH | `/api/bookings/:id/cancel` | Cancel own booking |

### Users

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/users` | Admin view users |
| PATCH | `/api/users/profile` | Update own profile |
| PATCH | `/api/users/:id/role` | Admin update user role |
| DELETE | `/api/users/:id` | Admin delete user |

### Payments

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/payments/create-payment-intent` | Create Stripe payment intent or local demo payment |

## MongoDB Schema Design

### User

```js
{
  name: String,
  email: String,
  password: String,
  role: "user" | "admin",
  timestamps: true
}
```

### Car

```js
{
  name: String,
  brand: String,
  location: String,
  type: String,
  fuelType: String,
  seats: Number,
  pricePerDay: Number,
  imageUrl: String,
  available: Boolean,
  timestamps: true
}
```

### Booking

```js
{
  user: ObjectId,
  car: ObjectId,
  pickupDate: Date,
  dropoffDate: Date,
  startDate: Date,
  endDate: Date,
  totalAmount: Number,
  status: "pending" | "confirmed" | "cancelled" | "completed",
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded",
  timestamps: true
}
```

## Setup Instructions

### 1. Start MongoDB

In Git Bash:

```bash
mkdir -p /c/data/db
mongod
```

Keep this terminal open.

### 2. Open a New Git Bash Window

Go to the project:

```bash
cd /c/Users/Gayathri/Documents/Codex/2026-06-09/files-mentioned-by-the-user-1754390483/outputs/SecureRide-AI
```

### 3. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

Admin login:

```text
Email: admin@secureride.ai
Password: Admin123!
```

### 4. Frontend Setup

Open another Git Bash window:

```bash
cd /c/Users/Gayathri/Documents/Codex/2026-06-09/files-mentioned-by-the-user-1754390483/outputs/SecureRide-AI/frontend
npm install
cp .env.example .env
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Important Notes

- Keep MongoDB running while using the app.
- Keep backend running in one terminal.
- Keep frontend running in another terminal.
- If Stripe key is not added, the app uses a simulated local payment flow so bookings can still be confirmed.
- Do not commit `.env` files to GitHub.

## Required Color Palette

- Primary: `#2563EB`
- Secondary: `#0F172A`
- Accent: `#F97316`
- Background: `#F8FAFC`
