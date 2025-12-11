const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '7d'
  });
};

const register = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object') {
      console.warn('Register called with empty or invalid req.body; headers:', req.headers['content-type']);
      return res.status(400).json({ message: 'Request body required. Ensure Content-Type: application/json and a JSON body is sent.' });
    }

    const { email, password } = req.body;
    console.log('Register request:', { email, password: password ? '***' : undefined });

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    console.log('Getting database connection...');
    const connection = await pool.getConnection();
    console.log('Connection acquired');
    
    const [existingUser] = await connection.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      connection.release();
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const [result] = await connection.execute(
      'INSERT INTO users (email, password_hash) VALUES (?, ?)',
      [email, hashedPassword]
    );

    const token = generateToken(result.insertId);

    connection.release();
    res.status(201).json({ 
      message: 'User registered successfully',
      token,
      userId: result.insertId 
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

const login = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object') {
      console.warn('Login called with empty or invalid req.body; headers:', req.headers['content-type']);
      return res.status(400).json({ message: 'Request body required. Ensure Content-Type: application/json and a JSON body is sent.' });
    }

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const connection = await pool.getConnection();

    const [users] = await connection.execute(
      'SELECT id, password_hash FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = users[0];
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      connection.release();
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user.id);

    connection.release();
    res.json({ 
      message: 'Login successful',
      token,
      userId: user.id 
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};

const logout = (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out successfully' });
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.user.userId;

    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const connection = await pool.getConnection();

    // Delete all notes for this user
    await connection.execute(
      'DELETE FROM notes WHERE user_id = ?',
      [userId]
    );

    // Delete the user
    await connection.execute(
      'DELETE FROM users WHERE id = ?',
      [userId]
    );

    connection.release();
    res.clearCookie('token');
    res.json({ message: 'User account deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Server error during account deletion' });
  }
};

module.exports = {
  register,
  login,
  logout,
  deleteUser
};
