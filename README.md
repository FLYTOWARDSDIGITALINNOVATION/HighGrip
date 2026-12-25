# HighGrip

HighGrip is a full-stack web application built with **React (Vite)** on the frontend and **Node.js / Express / MongoDB** on the backend.

## Tech Stack

- **Frontend:** React 19, Vite, React Router, Axios, Framer Motion, Chart.js, Lucide React
- **Backend:** Node.js, Express 5, MongoDB (Mongoose), JWT Authentication, Bcryptjs, Multer

## Project Structure

```text
HighGrip/
├── backend/                # Express API server & MongoDB models
│   ├── db.js               # MongoDB connection setup
│   ├── server.js           # Main Express server & routes
│   ├── seed_categories.js  # Seed script for categories
│   ├── seed_products_v2.js # Seed script for products
│   └── uploads/            # Uploaded product/category images
├── frontend/               # React + Vite client application
│   ├── src/                # Application source code
│   ├── public/             # Static assets
│   └── vite.config.js      # Vite configuration
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas URI)

## Environment Setup

1. **Backend (`backend/.env`)**
   Configure your MongoDB connection string, JWT secret, and port:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

2. **Frontend (`frontend/.env`)**
   Configure the backend API URL if needed (e.g., `VITE_API_URL=http://localhost:5000`).

## Commands

### 1. Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# (Optional) Seed database with initial categories and products
node seed_categories.js
node seed_products_v2.js

# Start the backend server
node server.js
```

### 2. Frontend

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Preview production build
npm run serve
```
