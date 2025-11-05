const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const mongoose = require('mongoose');

// Create a new feedback
router.post('/', async (req, res) => {
  try {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        error: 'Database not available',
        message: 'Feedback service temporarily unavailable. Please try again later.'
      });
    }

    const { name, role, company, quote, rating, service } = req.body;

    // Validation
    if (!name || !role || !quote) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['name', 'role', 'quote']
      });
    }

    const feedback = new Feedback({
      name,
      role,
      company,
      quote,
      rating: rating || 5,
      service: service || 'other'
    });

    await feedback.save();

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: {
        id: feedback._id,
        name: feedback.name,
        role: feedback.role,
        quote: feedback.quote,
        rating: feedback.rating,
        createdAt: feedback.createdAt
      }
    });

  } catch (error) {
    console.error('Feedback creation error:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation failed',
        details: Object.values(error.errors).map(err => err.message)
      });
    }

    res.status(500).json({
      error: 'Failed to submit feedback',
      message: 'Please try again later'
    });
  }
});

// Get all public feedback
router.get('/', async (req, res) => {
  try {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      return res.json({
        success: true,
        data: [],
        pagination: {
          current: 1,
          pages: 0,
          total: 0
        },
        message: 'Database not available - showing empty results'
      });
    }

    const { page = 1, limit = 10, service, featured, rating } = req.query;
    
    const filter = { isPublic: true };
    if (service) filter.service = service;
    if (featured === 'true') filter.isFeatured = true;
    if (rating) filter.rating = { $gte: parseInt(rating) };

    const feedbacks = await Feedback.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Feedback.countDocuments(filter);

    res.json({
      success: true,
      data: feedbacks,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Get feedback error:', error);
    res.status(500).json({
      error: 'Failed to fetch feedback',
      message: 'Please try again later'
    });
  }
});

// Get featured feedback
router.get('/featured', async (req, res) => {
  try {
    const { limit = 8 } = req.query;

    const feedbacks = await Feedback.find({ 
      isPublic: true, 
      isFeatured: true 
    })
    .sort({ createdAt: -1 })
    .limit(parseInt(limit))
    .select('-__v');

    res.json({
      success: true,
      data: feedbacks
    });

  } catch (error) {
    console.error('Get featured feedback error:', error);
    res.status(500).json({
      error: 'Failed to fetch featured feedback',
      message: 'Please try again later'
    });
  }
});

// Get feedback by ID
router.get('/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id).select('-__v');
    
    if (!feedback) {
      return res.status(404).json({
        error: 'Feedback not found'
      });
    }

    res.json({
      success: true,
      data: feedback
    });

  } catch (error) {
    console.error('Get feedback error:', error);
    res.status(500).json({
      error: 'Failed to fetch feedback',
      message: 'Please try again later'
    });
  }
});

// Update feedback (admin only)
router.patch('/:id', async (req, res) => {
  try {
    const { isPublic, isFeatured } = req.body;

    const updateData = {};
    if (typeof isPublic === 'boolean') updateData.isPublic = isPublic;
    if (typeof isFeatured === 'boolean') updateData.isFeatured = isFeatured;

    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-__v');

    if (!feedback) {
      return res.status(404).json({
        error: 'Feedback not found'
      });
    }

    res.json({
      success: true,
      message: 'Feedback updated successfully',
      data: feedback
    });

  } catch (error) {
    console.error('Update feedback error:', error);
    res.status(500).json({
      error: 'Failed to update feedback',
      message: 'Please try again later'
    });
  }
});

// Delete feedback
router.delete('/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    
    if (!feedback) {
      return res.status(404).json({
        error: 'Feedback not found'
      });
    }

    res.json({
      success: true,
      message: 'Feedback deleted successfully'
    });

  } catch (error) {
    console.error('Delete feedback error:', error);
    res.status(500).json({
      error: 'Failed to delete feedback',
      message: 'Please try again later'
    });
  }
});

module.exports = router;


