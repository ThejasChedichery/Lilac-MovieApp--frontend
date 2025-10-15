# Mini Movie Search Save App

A full-stack movie search application built with MERN stack (MongoDB, Express, React, Node.js).

## Features

- User Registration & Login with JWT authentication
- Search movies using OMDb API
- Save favorite movies to your profile
- View all saved movies
- Delete movies from saved list (Bonus feature)

## Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite
- Bootstrap 5

**Backend:**
- Node.js with Express
- TypeScript
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

## Project Structure

```
project/
├── frontend/ (this folder)
│   ├── src/
│   │   ├── App.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── MovieSearch.tsx
│   │   └── SavedMovies.tsx
│   └── package.json
└── backend/ (create separately)
    ├── server.ts
    └── App/
        ├── Model/
        ├── Controller/
        ├── Router/
        ├── Validation/
        └── Utils/
```

## Setup Instructions

### Backend Setup

1. **Create backend folder:**
```bash
mkdir backend
cd backend
```

2. **Initialize and install dependencies:**
```bash
npm init -y
npm install express mongoose bcryptjs jsonwebtoken cors dotenv axios
npm install -D typescript @types/express @types/node @types/bcryptjs @types/jsonwebtoken @types/cors ts-node nodemon
```

3. **Copy all backend code from BACKEND_CODE.md file**

4. **Create .env file in backend folder:**
```
MONGO_URL=mongodb://localhost:27017/movieapp
JWT_SECRET=Seclob@2025
PORT=3000
OMDB_API_KEY=d5a7c019
```

5. **Setup MongoDB:**
   - Install MongoDB locally OR
   - Use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas
   - Update MONGO_URL in .env with your connection string

6. **Run backend server:**
```bash
npm run dev
```

Backend will run on http://localhost:3000

### Frontend Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Run frontend:**
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Movies (Protected)
- `GET /api/movies/search?title=<movie_title>` - Search movies
- `POST /api/movies/save` - Save movie
- `GET /api/movies/list` - List saved movies
- `DELETE /api/movies/delete/:id` - Delete saved movie

## Usage

1. Start MongoDB (if using local)
2. Start backend server: `cd backend && npm run dev`
3. Start frontend: `npm run dev`
4. Open browser to http://localhost:5173
5. Register a new account
6. Login and start searching movies!

## OMDb API

This app uses the OMDb API to search movies.
API Key: d5a7c019
Documentation: http://www.omdbapi.com/

## Notes for Interview

- Clean, simple code structure
- Bootstrap for styling (no complex UI libraries)
- API calls made directly in components (no separate API layer)
- Follows the coding pattern provided in examples
- All required features implemented including bonus delete feature
- JWT authentication with bcrypt password hashing
- Proper error handling and validation

## Screenshots

- Login/Register pages with Bootstrap forms
- Movie search with grid layout
- Saved movies page with delete option
- Responsive design

## Author

Built for interview assessment - 3 hour machine test
