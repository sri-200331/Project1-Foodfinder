# Food Finder – MERN Full-Stack Project

A full-stack recipe discovery application built with React, Node.js, Express and MongoDB.

## Features

### Frontend
- Recipe search
- Category and cuisine filters
- Recipe cards and details page
- Register / Login
- JWT authentication
- Add/remove favorites
- My Favorites page
- Responsive UI
- Axios API integration
- React Router

### Backend
- Express REST API
- MongoDB + Mongoose
- JWT authentication
- bcrypt password hashing
- Recipe CRUD endpoints
- User favorites
- Protected routes
- Validation and error handling
- Seed script with sample recipes

## Project structure

```text
Food-Finder-Full-Stack/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/authMiddleware.js
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── services/api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    └── package.json
```

## 1. Backend setup

```bash
cd backend
npm install
```

Create `.env` from `.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/foodfinder
JWT_SECRET=replace_with_a_long_random_secret
```

Start:

```bash
npm run dev
```

Seed sample recipes in another terminal:

```bash
npm run seed
```

## 2. Frontend setup

```bash
cd frontend
npm install
```

Create `.env` from `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start:

```bash
npm run dev
```

## API flow

```text
React UI
   ↓ Axios
Express Route
   ↓
Controller
   ↓
Mongoose Model
   ↓
MongoDB
   ↓
JSON response
   ↓
React state
   ↓
UI
```

## Important interview explanation

"I upgraded my Food Finder project from a frontend application to a MERN full-stack application. Previously the UI handled recipe data on the client side. In the upgraded version, I created an Express REST API and MongoDB database for recipes and users. I implemented JWT authentication, bcrypt password hashing and protected favorite routes. The React frontend communicates with the backend through Axios."

## Backend endpoints

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`

### Recipes
- GET `/api/recipes`
- GET `/api/recipes/:id`
- POST `/api/recipes` (protected)
- PUT `/api/recipes/:id` (protected)
- DELETE `/api/recipes/:id` (protected)

### Favorites
- GET `/api/favorites`
- POST `/api/favorites/:recipeId`
- DELETE `/api/favorites/:recipeId`

## Future enhancements

- Reviews and ratings
- Ingredient-based "What's in my kitchen?" search
- Admin dashboard
- Image upload with Cloudinary
- Meal planner
- AI recipe assistant
- Pagination and advanced filtering
