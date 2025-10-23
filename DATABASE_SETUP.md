# Database Setup Guide

## Option 1: MongoDB Atlas (Recommended - Cloud Database)

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/atlas
   - Sign up for a free account
   - Create a new cluster (free tier available)

2. **Get Connection String**
   - In Atlas dashboard, click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

3. **Create .env.local file**
   ```bash
   # Create the file in your project root
   touch .env.local
   ```

4. **Add to .env.local**
   ```env
   # Database Configuration
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bmp-photography?retryWrites=true&w=majority
   
   # NextAuth Configuration
   NEXTAUTH_SECRET=your-super-secret-key-here-change-this-in-production
   NEXTAUTH_URL=http://localhost:3000
   
   # Admin Credentials
   ADMIN_EMAIL=admin@bmpphotography.com
   ADMIN_PASSWORD=admin123
   
   # Cloudinary Configuration (optional for now)
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

## Option 2: Local MongoDB

1. **Install MongoDB**
   - Download from https://www.mongodb.com/try/download/community
   - Install and start MongoDB service

2. **Create .env.local file**
   ```env
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/bmp-photography
   
   # NextAuth Configuration
   NEXTAUTH_SECRET=your-super-secret-key-here-change-this-in-production
   NEXTAUTH_URL=http://localhost:3000
   
   # Admin Credentials
   ADMIN_EMAIL=admin@bmpphotography.com
   ADMIN_PASSWORD=admin123
   ```

## Quick Setup Commands

```bash
# Create .env.local file
echo "MONGODB_URI=mongodb://localhost:27017/bmp-photography" > .env.local
echo "NEXTAUTH_SECRET=your-super-secret-key-here" >> .env.local
echo "NEXTAUTH_URL=http://localhost:3000" >> .env.local
echo "ADMIN_EMAIL=admin@bmpphotography.com" >> .env.local
echo "ADMIN_PASSWORD=admin123" >> .env.local

# Restart the development server
npm run dev
```

## Testing Database Connection

After setting up the environment variables:

1. Restart your development server: `npm run dev`
2. Go to http://localhost:3000/admin/login
3. Login with admin credentials
4. Check the dashboard - it should show real data from database
5. Try creating a booking from the contact form
6. Check admin bookings page to see the stored data

## Troubleshooting

- **Connection Error**: Check your MONGODB_URI format
- **Authentication Error**: Verify username/password in connection string
- **Network Error**: Check if MongoDB service is running (for local) or network access (for Atlas)
