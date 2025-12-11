const pool = require('../config/db');

const getNotes = async (req, res) => {
  try {
    const userId = req.user.userId;
    const connection = await pool.getConnection();

    const [notes] = await connection.execute(
      'SELECT id, title, content, created_at, updated_at FROM notes WHERE user_id = ? ORDER BY updated_at DESC',
      [userId]
    );

    connection.release();
    res.json({ notes });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({ message: 'Server error fetching notes' });
  }
};

const createNote = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const connection = await pool.getConnection();

    const [result] = await connection.execute(
      'INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)',
      [userId, title, content]
    );

    connection.release();
    res.status(201).json({ 
      message: 'Note created successfully',
      noteId: result.insertId 
    });
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({ message: 'Server error creating note' });
  }
};

const updateNote = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const connection = await pool.getConnection();

    // Check if note belongs to user
    const [notes] = await connection.execute(
      'SELECT id FROM notes WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (notes.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Note not found' });
    }

    await connection.execute(
      'UPDATE notes SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?',
      [title, content, id, userId]
    );

    connection.release();
    res.json({ message: 'Note updated successfully' });
  } catch (error) {
    console.error('Update note error:', error);
    res.status(500).json({ message: 'Server error updating note' });
  }
};

const deleteNote = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const connection = await pool.getConnection();

    // Check if note belongs to user
    const [notes] = await connection.execute(
      'SELECT id FROM notes WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (notes.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Note not found' });
    }

    await connection.execute(
      'DELETE FROM notes WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    connection.release();
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ message: 'Server error deleting note' });
  }
};

module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote
};
