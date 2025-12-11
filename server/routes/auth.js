const express = require('express');
const { register, login, logout, deleteUser } = require('../controllers/authController');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.delete('/user', authenticateToken, deleteUser);

module.exports = router;
