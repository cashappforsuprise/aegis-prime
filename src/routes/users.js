import express from 'express';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Get all users (protected)
router.get('/', verifyToken, (req, res) => {
  try {
    // TODO: Query database for users
    const users = [
      { id: 1, username: 'admin', email: 'admin@aegis.local', role: 'admin' },
      { id: 2, username: 'monitor', email: 'monitor@aegis.local', role: 'user' }
    ];
    
    res.json({
      success: true,
      data: users,
      count: users.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user by ID (protected)
router.get('/:id', verifyToken, (req, res) => {
  try {
    const { id } = req.params;
    
    // TODO: Query database for specific user
    const user = {
      id,
      username: 'user_' + id,
      email: `user${id}@aegis.local`,
      role: 'user'
    };
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new user (protected)
router.post('/', verifyToken, (req, res) => {
  try {
    const { username, email, role } = req.body;
    
    if (!username || !email) {
      return res.status(400).json({ error: 'Username and email required' });
    }
    
    // TODO: Save to database
    const newUser = {
      id: Date.now(),
      username,
      email,
      role: role || 'user'
    };
    
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: newUser
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update user (protected)
router.put('/:id', verifyToken, (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    // TODO: Update in database
    res.json({
      success: true,
      message: 'User updated successfully',
      data: { id, ...updates }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete user (protected)
router.delete('/:id', verifyToken, (req, res) => {
  try {
    const { id } = req.params;
    
    // TODO: Delete from database
    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
