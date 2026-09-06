import express from 'express';
import Room from '../models/Room.js';

const router = express.Router();

// Get all available rooms
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    
    const query = { isAvailable: true };
    
    if (category) {
      query.category = category;
    }
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    const rooms = await Room.find(query).sort({ price: 1 });
    
    res.json({ success: true, rooms });
  } catch (error) {
    console.error('Get rooms error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Get room by ID
router.get('/:id', async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    
    if (!room) {
      return res.status(404).json({ success: false, message: 'Xona topilmadi' });
    }

    res.json({ success: true, room });
  } catch (error) {
    console.error('Get room error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

export default router;
