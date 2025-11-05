const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// Get all published blog posts
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      category, 
      tag, 
      search, 
      featured,
      sort = 'publishedAt' 
    } = req.query;
    
    const filter = { isPublished: true };
    
    if (category) filter.category = category;
    if (tag) filter.tags = { $in: [tag] };
    if (featured === 'true') filter.isFeatured = true;
    if (search) {
      filter.$text = { $search: search };
    }

    const sortOptions = {};
    if (sort === 'publishedAt') sortOptions.publishedAt = -1;
    if (sort === 'viewCount') sortOptions.viewCount = -1;
    if (sort === 'title') sortOptions.title = 1;

    const blogs = await Blog.find(filter)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-content -__v');

    const total = await Blog.countDocuments(filter);

    res.json({
      success: true,
      data: blogs,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Get blogs error:', error);
    res.status(500).json({
      error: 'Failed to fetch blog posts',
      message: 'Please try again later'
    });
  }
});

// Get blog post by slug
router.get('/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ 
      slug: req.params.slug, 
      isPublished: true 
    }).select('-__v');
    
    if (!blog) {
      return res.status(404).json({
        error: 'Blog post not found'
      });
    }

    // Increment view count
    await Blog.findByIdAndUpdate(blog._id, { 
      $inc: { viewCount: 1 } 
    });

    res.json({
      success: true,
      data: blog
    });

  } catch (error) {
    console.error('Get blog error:', error);
    res.status(500).json({
      error: 'Failed to fetch blog post',
      message: 'Please try again later'
    });
  }
});

// Create new blog post (admin only)
router.post('/', async (req, res) => {
  try {
    const {
      slug,
      title,
      excerpt,
      content,
      author,
      tags,
      category,
      featuredImage,
      isPublished = true,
      isFeatured = false
    } = req.body;

    // Validation
    if (!slug || !title || !excerpt || !content) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['slug', 'title', 'excerpt', 'content']
      });
    }

    const blog = new Blog({
      slug,
      title,
      excerpt,
      content,
      author: author || 'MarketIQ Team',
      tags: tags || [],
      category: category || 'strategy',
      featuredImage,
      isPublished,
      isFeatured
    });

    await blog.save();

    res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      data: {
        id: blog._id,
        slug: blog.slug,
        title: blog.title,
        createdAt: blog.createdAt
      }
    });

  } catch (error) {
    console.error('Blog creation error:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation failed',
        details: Object.values(error.errors).map(err => err.message)
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        error: 'Blog post with this slug already exists'
      });
    }

    res.status(500).json({
      error: 'Failed to create blog post',
      message: 'Please try again later'
    });
  }
});

// Update blog post (admin only)
router.patch('/:id', async (req, res) => {
  try {
    const updateData = req.body;
    
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-__v');

    if (!blog) {
      return res.status(404).json({
        error: 'Blog post not found'
      });
    }

    res.json({
      success: true,
      message: 'Blog post updated successfully',
      data: blog
    });

  } catch (error) {
    console.error('Update blog error:', error);
    res.status(500).json({
      error: 'Failed to update blog post',
      message: 'Please try again later'
    });
  }
});

// Delete blog post (admin only)
router.delete('/:id', async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    
    if (!blog) {
      return res.status(404).json({
        error: 'Blog post not found'
      });
    }

    res.json({
      success: true,
      message: 'Blog post deleted successfully'
    });

  } catch (error) {
    console.error('Delete blog error:', error);
    res.status(500).json({
      error: 'Failed to delete blog post',
      message: 'Please try again later'
    });
  }
});

// Get blog categories and tags
router.get('/meta/categories', async (req, res) => {
  try {
    const categories = await Blog.distinct('category', { isPublished: true });
    const tags = await Blog.distinct('tags', { isPublished: true });
    
    res.json({
      success: true,
      data: {
        categories,
        tags: tags.filter(tag => tag) // Remove null/empty tags
      }
    });

  } catch (error) {
    console.error('Get blog meta error:', error);
    res.status(500).json({
      error: 'Failed to fetch blog metadata',
      message: 'Please try again later'
    });
  }
});

module.exports = router;


