# Environment Setup Guide

## Required Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/bmp-photography

# NextAuth.js
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Admin Credentials
ADMIN_EMAIL=admin@bmpphotography.com
ADMIN_PASSWORD=admin123

# Cloudinary (Optional - for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email (Optional - for notifications)
EMAIL_FROM=noreply@bmpphotography.com
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email@gmail.com
EMAIL_SERVER_PASSWORD=your-app-password
```

## Quick Setup Commands

1. **Copy environment template:**
   ```bash
   cp setup-env.md .env.local
   ```

2. **Edit the file and update the values:**
   - Replace `your-secret-key-here` with a random string
   - Update MongoDB URI if using a different database
   - Change admin credentials for security

3. **Generate a secure secret:**
   ```bash
   openssl rand -base64 32
   ```

## MongoDB Setup Options

### Option 1: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use: `MONGODB_URI=mongodb://localhost:27017/bmp-photography`

### Option 2: MongoDB Atlas (Recommended for production)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string
4. Use: `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bmp-photography`

## Security Notes

- Never commit `.env.local` to version control
- Use strong passwords for admin credentials
- Generate a secure NEXTAUTH_SECRET
- Use environment-specific URLs for NEXTAUTH_URL
