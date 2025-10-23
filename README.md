# BMP Photography Website

A professional photography website built with Next.js 15, featuring a responsive design, admin panel, and media management system.

## Features

- **Responsive Design**: Mobile-first approach with world-class UI
- **Admin Panel**: Complete CMS for managing bookings, testimonials, and media
- **Media Management**: Photo and video upload with Cloudinary integration
- **Contact Forms**: Professional inquiry and booking forms
- **SEO Optimized**: Server-side rendering for better search engine visibility

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js
- **Media Storage**: Cloudinary
- **Forms**: React Hook Form with Zod validation

## Setup Instructions

### 1. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/bmp-photography

# NextAuth
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Admin Credentials
ADMIN_EMAIL=admin@bmpphotography.com
ADMIN_PASSWORD=admin123

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel pages
│   ├── api/               # API routes
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── gallery/           # Gallery page
│   └── page.tsx           # Home page
├── components/            # Reusable components
├── lib/                   # Utility functions
├── models/                # Database models
└── types/                 # TypeScript types
```

## Admin Panel

Access the admin panel at `/admin` with the credentials specified in your environment variables.

### Features:
- Dashboard with statistics
- Media management (photos/videos)
- Booking management
- Testimonial management
- File upload system

## Deployment

The project is ready for deployment on Vercel, Netlify, or any other Next.js-compatible platform.

### Vercel Deployment:
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

## Development

- **Development**: `npm run dev`
- **Build**: `npm run build`
- **Start**: `npm start`
- **Lint**: `npm run lint`

## License

This project is private and proprietary.
