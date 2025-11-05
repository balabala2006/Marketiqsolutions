const express = require('express');
const router = express.Router();
const Career = require('../models/Career');

// Get all active job listings
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      type, 
      location, 
      department, 
      remote,
      search,
      sort = 'createdAt' 
    } = req.query;
    
    const filter = { isActive: true };
    
    if (type) filter.type = type;
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (department) filter.department = department;
    if (remote === 'true') filter.isRemote = true;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { skills: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const sortOptions = {};
    if (sort === 'createdAt') sortOptions.createdAt = -1;
    if (sort === 'title') sortOptions.title = 1;

    const careers = await Career.find(filter)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Career.countDocuments(filter);

    res.json({
      success: true,
      data: careers,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Get careers error:', error);
    res.status(500).json({
      error: 'Failed to fetch job listings',
      message: 'Please try again later'
    });
  }
});

// Get career by ID
router.get('/:id', async (req, res) => {
  try {
    const career = await Career.findOne({ 
      _id: req.params.id, 
      isActive: true 
    }).select('-__v');
    
    if (!career) {
      return res.status(404).json({
        error: 'Job listing not found'
      });
    }

    res.json({
      success: true,
      data: career
    });

  } catch (error) {
    console.error('Get career error:', error);
    res.status(500).json({
      error: 'Failed to fetch job listing',
      message: 'Please try again later'
    });
  }
});

// Create new job listing (admin only)
router.post('/', async (req, res) => {
  try {
    const {
      title,
      type,
      location,
      description,
      requirements,
      responsibilities,
      benefits,
      salary,
      experience,
      skills,
      department,
      isRemote,
      applicationEmail,
      applicationDeadline
    } = req.body;

    // Validation
    if (!title || !type || !location || !description || !applicationEmail) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['title', 'type', 'location', 'description', 'applicationEmail']
      });
    }

    const career = new Career({
      title,
      type,
      location,
      description,
      requirements: requirements || [],
      responsibilities: responsibilities || [],
      benefits: benefits || [],
      salary,
      experience,
      skills: skills || [],
      department: department || 'marketing',
      isRemote: isRemote || false,
      applicationEmail,
      applicationDeadline
    });

    await career.save();

    res.status(201).json({
      success: true,
      message: 'Job listing created successfully',
      data: {
        id: career._id,
        title: career.title,
        type: career.type,
        location: career.location,
        createdAt: career.createdAt
      }
    });

  } catch (error) {
    console.error('Career creation error:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation failed',
        details: Object.values(error.errors).map(err => err.message)
      });
    }

    res.status(500).json({
      error: 'Failed to create job listing',
      message: 'Please try again later'
    });
  }
});

// Update job listing (admin only)
router.patch('/:id', async (req, res) => {
  try {
    const updateData = req.body;
    
    const career = await Career.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-__v');

    if (!career) {
      return res.status(404).json({
        error: 'Job listing not found'
      });
    }

    res.json({
      success: true,
      message: 'Job listing updated successfully',
      data: career
    });

  } catch (error) {
    console.error('Update career error:', error);
    res.status(500).json({
      error: 'Failed to update job listing',
      message: 'Please try again later'
    });
  }
});

// Delete job listing (admin only)
router.delete('/:id', async (req, res) => {
  try {
    const career = await Career.findByIdAndDelete(req.params.id);
    
    if (!career) {
      return res.status(404).json({
        error: 'Job listing not found'
      });
    }

    res.json({
      success: true,
      message: 'Job listing deleted successfully'
    });

  } catch (error) {
    console.error('Delete career error:', error);
    res.status(500).json({
      error: 'Failed to delete job listing',
      message: 'Please try again later'
    });
  }
});

// Get job filters metadata
router.get('/meta/filters', async (req, res) => {
  try {
    const types = await Career.distinct('type', { isActive: true });
    const departments = await Career.distinct('department', { isActive: true });
    const locations = await Career.distinct('location', { isActive: true });
    const skills = await Career.distinct('skills', { isActive: true });
    
    res.json({
      success: true,
      data: {
        types,
        departments,
        locations,
        skills: skills.filter(skill => skill) // Remove null/empty skills
      }
    });

  } catch (error) {
    console.error('Get career filters error:', error);
    res.status(500).json({
      error: 'Failed to fetch job filters',
      message: 'Please try again later'
    });
  }
});

module.exports = router;


