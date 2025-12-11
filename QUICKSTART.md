# MyNotes - Quick Start Guide

## Prerequisites
- **MySQL** must be installed and running
- **Node.js** (v16+) and **npm** installed

## Quick Setup (5 minutes)

### Step 1: Update Database Credentials
Edit `.env` file with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mynotes_db
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
FRONTEND_URL=http://localhost:3000
```

### Step 2: Install Dependencies
```bash
npm install
cd mynotesfinalproj && npm install && cd ..
```

### Step 3: Initialize Database
```bash
npm run init-db
```
This creates the database and tables automatically.

### Step 4: Start the App
```bash
npm run dev
```

✅ Done! Access the app at **http://localhost:3000**

## Default Behavior
- Backend server runs on `http://localhost:5000`
- Frontend app runs on `http://localhost:3000`
- Both start concurrently with `npm run dev`

## First Time Use
1. Click "Sign up" at `/login`
2. Create an account with email and password
3. You'll be logged in automatically
4. Start creating notes!

## Running Separately (if needed)
```bash
# Terminal 1
npm run dev:server

# Terminal 2
npm run dev:client
```

## Troubleshooting Quick Links
- **Database error?** → Check MySQL is running and credentials in `.env`
- **Can't connect to API?** → Ensure backend is on port 5000
- **Port already in use?** → Change PORT in `.env`

## Project Features Completed ✓
- ✓ User registration with email/password
- ✓ Secure login with JWT tokens
- ✓ Create, edit, delete notes
- ✓ View all personal notes
- ✓ Responsive design with Tailwind CSS
- ✓ User data privacy (each user only sees their notes)
- ✓ Password hashing with bcryptjs
- ✓ Clean, intuitive UI

Enjoy using MyNotes! 📝
