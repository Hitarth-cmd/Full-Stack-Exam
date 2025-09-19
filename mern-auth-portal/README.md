# MERN Authentication Portal

A simple authentication system built with MongoDB, Express.js, React, and Node.js.

## Features

- User Registration with form validation
- Secure Login with JWT tokens  
- Password encryption using bcrypt
- Protected routes and dashboard
- Simple, clean UI perfect for exams
- MongoDB database integration

## Quick Setup for Exam

### Prerequisites
- Node.js installed
- MongoDB Atlas account (free)

### 1. MongoDB Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account and cluster
3. Create database user
4. Get connection string
5. Replace in `backend/.env` file

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```

### 3. Frontend Setup  
```bash
cd frontend
npm install
npm start
```

### 4. Test the Application
- Register: Create new account
- Login: Sign in with credentials
- Dashboard: View user information
- Logout: Sign out

## Project Structure

```
mern-auth-portal/
├── backend/
│   ├── models/User.js      # User schema
│   ├── routes/auth.js      # Auth endpoints
│   ├── middleware/         # Auth & validation
│   └── server.js          # Express server
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # Auth context
│   │   └── utils/         # Helper functions
│   └── public/
└── README.md
```

## Environment Variables

Create `backend/.env`:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

## API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user  
- `GET /api/auth/me` - Get user profile
- `POST /api/auth/logout` - Logout user

## Technologies Used

- **Frontend**: React, React Router, Axios
- **Backend**: Node.js, Express.js, JWT
- **Database**: MongoDB with Mongoose
- **Security**: bcrypt for password hashing

## For Your Exam

This project includes:
✅ Complete MERN stack implementation  
✅ User authentication system
✅ Clean, simple UI  
✅ Database integration
✅ Security best practices
✅ Ready to run and demo

## Troubleshooting

1. **MongoDB Connection Error**: Update connection string in `.env`
2. **Port Issues**: Change ports in package.json if needed  
3. **CORS Errors**: Check backend CORS configuration
4. **Missing Dependencies**: Run `npm install` in both folders

## Demo

1. Start backend: `npm run dev` (port 5000)
2. Start frontend: `npm start` (port 3000/3001)  
3. Register new user
4. Login and view dashboard
5. Test logout functionality

Perfect for demonstrating MERN stack knowledge in exams! 🚀