# MarketIQ Backend API

A comprehensive backend API for MarketIQ Solutions built with Express.js and MongoDB Atlas.

## Features

- **Contact Management**: Handle contact form submissions
- **Feedback System**: Manage client testimonials and feedback
- **Blog Management**: Full CRUD operations for blog posts
- **Career Management**: Job listings and applications
- **Team Management**: Team member profiles and information
- **MongoDB Atlas Integration**: Cloud database with Mongoose ODM
- **Security**: Helmet, CORS, rate limiting
- **Error Handling**: Comprehensive error handling and validation

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Environment Configuration

1. Copy the example environment file:
```bash
cp env.example .env
```

2. Update `.env` with your MongoDB Atlas connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/marketiq?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 3. MongoDB Atlas Setup

1. Create a MongoDB Atlas account at [mongodb.com](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user with read/write permissions
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and update the `MONGODB_URI` in `.env`

### 4. Seed the Database (Optional)

To populate the database with sample data:

```bash
node seed.js
```

This will create:
- Sample feedback/testimonials
- Blog posts
- Job listings
- Team members

### 5. Start the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (admin)
- `GET /api/contact/:id` - Get contact by ID
- `PATCH /api/contact/:id/status` - Update contact status
- `DELETE /api/contact/:id` - Delete contact

### Feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback` - Get all public feedback
- `GET /api/feedback/featured` - Get featured feedback
- `GET /api/feedback/:id` - Get feedback by ID
- `PATCH /api/feedback/:id` - Update feedback (admin)
- `DELETE /api/feedback/:id` - Delete feedback

### Blog
- `GET /api/blog` - Get all published blog posts
- `GET /api/blog/:slug` - Get blog post by slug
- `POST /api/blog` - Create blog post (admin)
- `PATCH /api/blog/:id` - Update blog post (admin)
- `DELETE /api/blog/:id` - Delete blog post (admin)
- `GET /api/blog/meta/categories` - Get categories and tags

### Careers
- `GET /api/careers` - Get all active job listings
- `GET /api/careers/:id` - Get job listing by ID
- `POST /api/careers` - Create job listing (admin)
- `PATCH /api/careers/:id` - Update job listing (admin)
- `DELETE /api/careers/:id` - Delete job listing (admin)
- `GET /api/careers/meta/filters` - Get job filters

### Team
- `GET /api/team` - Get all active team members
- `GET /api/team/:id` - Get team member by ID
- `GET /api/team/founders/list` - Get founders
- `POST /api/team` - Add team member (admin)
- `PATCH /api/team/:id` - Update team member (admin)
- `DELETE /api/team/:id` - Delete team member (admin)
- `GET /api/team/meta/departments` - Get departments and skills

### Health Check
- `GET /api/health` - Server health status

## Data Models

### Contact
- name, email, phone, message
- source, status
- timestamps

### Feedback
- name, role, company, quote
- rating, service, isPublic, isFeatured
- timestamps

### Blog
- slug, title, excerpt, content
- author, tags, category
- isPublished, isFeatured, viewCount
- timestamps

### Career
- title, type, location, description
- requirements, responsibilities, benefits
- salary, experience, skills, department
- isActive, isRemote, applicationEmail
- timestamps

### Team
- name, role, bio, email, phone
- social links, image, department
- isActive, isFounder, skills, achievements
- timestamps

## Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Mongoose schema validation
- **Error Handling**: Comprehensive error responses

## Development

The backend is designed to work seamlessly with the React frontend. Make sure to:

1. Start the backend server on port 5000
2. Start the frontend development server on port 5173
3. Update CORS settings if using different ports

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Use a production MongoDB Atlas cluster
3. Configure proper CORS origins
4. Set up environment variables securely
5. Consider adding authentication for admin routes
6. Set up monitoring and logging

## Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Check your connection string
   - Verify IP whitelist in MongoDB Atlas
   - Ensure database user has proper permissions

2. **CORS Errors**
   - Update `FRONTEND_URL` in `.env`
   - Check if frontend is running on the correct port

3. **Rate Limiting**
   - Adjust rate limit settings in `index.js`
   - Consider different limits for different endpoints

### Support

For issues or questions, contact the development team.


