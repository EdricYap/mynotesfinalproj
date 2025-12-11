const express = require('express');
const authenticateToken = require('../middleware/auth');
const { getNotes, createNote, updateNote, deleteNote } = require('../controllers/notesController');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

router.get('/', getNotes);
router.post('/', createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

module.exports = router;
