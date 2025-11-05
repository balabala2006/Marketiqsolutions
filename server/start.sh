#!/bin/bash
echo "Starting MarketIQ Backend Server..."
echo ""
echo "Make sure you have:"
echo "1. MongoDB Atlas connection string in .env file"
echo "2. Node.js installed"
echo ""
echo "Server will start on http://localhost:5000"
echo "Health check: http://localhost:5000/api/health"
echo ""
node index.js


