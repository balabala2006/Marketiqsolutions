const express = require('express');
const router = express.Router();
const Team = require('../models/Team');

// Get all active team members
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      department, 
      founder,
      search,
      sort = 'joinDate' 
    } = req.query;
    
    const filter = { isActive: true };
    
    if (department) filter.department = department;
    if (founder === 'true') filter.isFounder = true;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
        { bio: { $regex: search, $options: 'i' } },
        { skills: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const sortOptions = {};
    if (sort === 'joinDate') sortOptions.joinDate = -1;
    if (sort === 'name') sortOptions.name = 1;
    if (sort === 'founder') sortOptions.isFounder = -1;

    const team = await Team.find(filter)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Team.countDocuments(filter);

    res.json({
      success: true,
      data: team,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Get team error:', error);
    res.status(500).json({
      error: 'Failed to fetch team members',
      message: 'Please try again later'
    });
  }
});

// Get team member by ID
router.get('/:id', async (req, res) => {
  try {
    const member = await Team.findOne({ 
      _id: req.params.id, 
      isActive: true 
    }).select('-__v');
    
    if (!member) {
      return res.status(404).json({
        error: 'Team member not found'
      });
    }

    res.json({
      success: true,
      data: member
    });

  } catch (error) {
    console.error('Get team member error:', error);
    res.status(500).json({
      error: 'Failed to fetch team member',
      message: 'Please try again later'
    });
  }
});

// Create new team member (admin only)
router.post('/', async (req, res) => {
  try {
    const {
      name,
      role,
      bio,
      email,
      phone,
      social,
      image,
      department,
      isFounder,
      skills,
      achievements
    } = req.body;

    // Validation
    if (!name || !role || !email) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['name', 'role', 'email']
      });
    }

    const member = new Team({
      name,
      role,
      bio,
      email,
      phone,
      social: social || {},
      image,
      department: department || 'marketing',
      isFounder: isFounder || false,
      skills: skills || [],
      achievements: achievements || []
    });

    await member.save();

    res.status(201).json({
      success: true,
      message: 'Team member added successfully',
      data: {
        id: member._id,
        name: member.name,
        role: member.role,
        email: member.email,
        createdAt: member.createdAt
      }
    });

  } catch (error) {
    console.error('Team member creation error:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation failed',
        details: Object.values(error.errors).map(err => err.message)
      });
    }

    res.status(500).json({
      error: 'Failed to add team member',
      message: 'Please try again later'
    });
  }
});

// Update team member (admin only)
router.patch('/:id', async (req, res) => {
  try {
    const updateData = req.body;
    
    const member = await Team.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-__v');

    if (!member) {
      return res.status(404).json({
        error: 'Team member not found'
      });
    }

    res.json({
      success: true,
      message: 'Team member updated successfully',
      data: member
    });

  } catch (error) {
    console.error('Update team member error:', error);
    res.status(500).json({
      error: 'Failed to update team member',
      message: 'Please try again later'
    });
  }
});

// Delete team member (admin only)
router.delete('/:id', async (req, res) => {
  try {
    const member = await Team.findByIdAndDelete(req.params.id);
    
    if (!member) {
      return res.status(404).json({
        error: 'Team member not found'
      });
    }

    res.json({
      success: true,
      message: 'Team member deleted successfully'
    });

  } catch (error) {
    console.error('Delete team member error:', error);
    res.status(500).json({
      error: 'Failed to delete team member',
      message: 'Please try again later'
    });
  }
});

// Get founders
router.get('/founders/list', async (req, res) => {
  try {
    const founders = await Team.find({ 
      isActive: true, 
      isFounder: true 
    })
    .sort({ joinDate: 1 })
    .select('-__v');

    res.json({
      success: true,
      data: founders
    });

  } catch (error) {
    console.error('Get founders error:', error);
    res.status(500).json({
      error: 'Failed to fetch founders',
      message: 'Please try again later'
    });
  }
});

// Get team departments
router.get('/meta/departments', async (req, res) => {
  try {
    const departments = await Team.distinct('department', { isActive: true });
    const skills = await Team.distinct('skills', { isActive: true });
    
    res.json({
      success: true,
      data: {
        departments,
        skills: skills.filter(skill => skill) // Remove null/empty skills
      }
    });

  } catch (error) {
    console.error('Get team meta error:', error);
    res.status(500).json({
      error: 'Failed to fetch team metadata',
      message: 'Please try again later'
    });
  }
});

module.exports = router;


