# MyNotes - Personal Notes Application

A full-stack web application that allows users to securely create accounts and manage personal notes. Built with Next.js, Node.js/Express, and MySQL.

## Features

- **User Authentication**: Secure login/registration system with JWT tokens
- **Note Management**: Create, read, update, and delete personal notes
- **Data Privacy**: Each user can only access their own notes
- **Responsive UI**: Clean, intuitive interface built with Next.js and Tailwind CSS
- **Secure Backend**: Node.js with Express for RESTful API

## Project Structure

```
mynotesfinalproj/
├── server/                    # Backend (Node.js + Express)
│   ├── config/
│   │   └── db.js             # Database connection
│   ├── controllers/
│   │   ├── authController.js # Authentication logic
│   │   └── notesController.js# Notes CRUD logic
│   ├── middleware/
│   │   └── auth.js           # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js           # Auth endpoints
│   │   └── notes.js          # Notes endpoints
│   ├── index.js              # Main server file
│   └── initDb.js             # Database initialization script
│
├── mynotesfinalproj/          # Frontend (Next.js)
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/        # Login page
│   │   │   └── register/     # Registration page
│   │   ├── dashboard/        # Notes dashboard
│   │   ├── components/       # React components
│   │   ├── utils/
│   │   │   └── api.ts        # API client
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home (redirects to dashboard)
│   │   └── globals.css       # Global styles
│   ├── .env.local            # Frontend environment variables
│   └── package.json
│
├── .env                      # Backend environment variables
├── package.json              # Root scripts
└── README.md
```

## Requirements

- **Node.js** (v16 or higher)
- **MySQL** (v5.7 or higher)
- **npm** (v7 or higher)

## Installation & Setup

### 1. Clone/Extract the Project

```bash
cd mynotesfinalproj
```

### 2. Install Dependencies

```bash
# Install root and server dependencies
npm install

# Install frontend dependencies
cd mynotesfinalproj
npm install
cd ..
```

### 3. Configure Database

Update the `.env` file with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=mynotes_db
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
FRONTEND_URL=http://localhost:3000
```

### 4. Initialize Database

Run the database initialization script to create tables:

```bash
npm run init-db
```

This will:
- Create the `mynotes_db` database (if it doesn't exist)
- Create `users` table
- Create `notes` table with foreign key relationship

### 5. Start the Application

```bash
# Run both backend and frontend concurrently
npm run dev
```

This will:
- Start the backend server on `http://localhost:5000`
- Start the frontend on `http://localhost:3000`

**Alternative**: Run them separately

```bash
# Terminal 1: Start backend
npm run dev:server

# Terminal 2: Start frontend
npm run dev:client
```

## API Endpoints

### Authentication

- **POST** `/api/auth/register` - Register a new user
  - Body: `{ email: string, password: string }`
  - Returns: `{ token, userId, message }`

- **POST** `/api/auth/login` - Login user
  - Body: `{ email: string, password: string }`
  - Returns: `{ token, userId, message }`

- **POST** `/api/auth/logout` - Logout user
  - Returns: `{ message }`

### Notes (All require authentication)

- **GET** `/api/notes` - Get all user's notes
  - Returns: `{ notes: Note[] }`

- **POST** `/api/notes` - Create a new note
  - Body: `{ title: string, content: string }`
  - Returns: `{ noteId, message }`

- **PUT** `/api/notes/:id` - Update a note
  - Body: `{ title: string, content: string }`
  - Returns: `{ message }`

- **DELETE** `/api/notes/:id` - Delete a note
  - Returns: `{ message }`

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### Notes Table
```sql
CREATE TABLE notes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  content LONGTEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
```

## Features & Implementation

### Authentication Flow
1. User registers with email and password
2. Password is hashed using bcryptjs
3. User receives JWT token upon successful login
4. Token is stored in localStorage
5. Token is sent with each API request (Authorization header)

### Authorization
- JWT middleware validates token on protected routes
- Only authenticated users can access notes
- Users can only access their own notes (enforced at database level)

### CRUD Operations
- **Create**: Users can create new notes with title and content
- **Read**: Users can view all their notes, sorted by most recently updated
- **Update**: Users can edit their note's title and content
- **Delete**: Users can delete notes with confirmation dialog

### Security Features
- Passwords hashed with bcryptjs (10 salt rounds)
- JWT tokens expire after 7 days
- User data isolation enforced in database queries
- CORS configuration for secure cross-origin requests
- Environment variables for sensitive credentials

## Frontend Pages

### Login Page (`/login`)
- Email and password input
- Error handling
- Link to registration page
- Clean, responsive design

### Registration Page (`/register`)
- Email and password input
- Password confirmation
- Validation (6+ character password)
- Error handling
- Link to login page

### Dashboard Page (`/dashboard`)
- Protected route (redirects to login if not authenticated)
- Display all user's notes in grid layout
- Create new note button
- Edit/Delete options for each note
- Real-time note updates
- Logout functionality

## Styling

- Built with **Tailwind CSS** for responsive, modern design
- Color scheme: Indigo primary color with complementary grays
- Mobile-first responsive design
- Clean, intuitive UI for authentication and note management

## Testing the Application

1. **Register a new account**
   - Go to `/register`
   - Enter email and password
   - Click "Sign Up"

2. **Create a note**
   - Click "New Note" button
   - Enter title and content
   - Click "Create Note"

3. **Edit a note**
   - Click "Edit" on any note card
   - Update the title/content
   - Click "Update Note"

4. **Delete a note**
   - Click "Delete" on any note card
   - Confirm deletion
   - Note will be removed

5. **Logout**
   - Click "Logout" button in header
   - You will be redirected to login page

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Check database credentials in `.env`
- Run `npm run init-db` to initialize database

### API Not Connecting
- Ensure backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check browser console for CORS errors

### Port Already in Use
- Change PORT in `.env` file
- Or stop the process using the port

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **JWT** - Token-based authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **Next.js** - React framework
- **React 19** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **TypeScript** - Type safety

## License

This project is for educational purposes as part of the ADV101 course.

## Support

For issues or questions, please contact the development team.
