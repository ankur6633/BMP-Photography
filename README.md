# BMP Photography Website

A modern, responsive photography website built with Next.js 14, featuring a public gallery, contact forms, and an admin panel for content management.

## 🚀 Features

### Public Website
- **Home Page**: Hero section, services overview, testimonials, and call-to-action
- **About Page**: Company story, team information, and equipment details
- **Gallery Page**: Categorized photo gallery with filtering and view modes
- **Contact Page**: Inquiry form with service selection and date preferences
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### Admin Panel
- **Authentication**: Secure login with NextAuth.js
- **Dashboard**: Overview of bookings, photos, and system status
- **Gallery Management**: Add, edit, delete, and feature photos
- **Booking Management**: View and manage client inquiries
- **Protected Routes**: Secure admin-only access

### Technical Features
- **Next.js 14**: App Router with server-side rendering
- **TypeScript**: Full type safety throughout the application
- **MongoDB**: Database with Mongoose ODM
- **NextAuth.js**: Authentication and session management
- **Tailwind CSS**: Modern, responsive styling
- **Form Validation**: Zod schema validation
- **API Routes**: RESTful API for data management

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bmp-photography
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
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
   ```

4. **Set up MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Update the `MONGODB_URI` in your `.env.local` file

5. **Run the development server**
```bash
npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔐 Admin Access

- **URL**: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- **Email**: admin@bmpphotography.com
- **Password**: admin123

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel pages
│   │   ├── dashboard/     # Admin dashboard
│   │   ├── gallery/       # Gallery management
│   │   ├── bookings/      # Booking management
│   │   └── login/         # Admin login
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth.js routes
│   │   └── contact/       # Contact form API
│   ├── about/             # About page
│   ├── gallery/           # Public gallery
│   ├── contact/           # Contact page
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── Header.tsx         # Site header
│   ├── Footer.tsx         # Site footer
│   ├── AdminSidebar.tsx   # Admin navigation
│   └── SessionProvider.tsx # Auth provider
├── lib/                   # Utility libraries
│   ├── db.ts              # Database connection
│   └── auth.ts            # NextAuth configuration
├── models/                # Database models
│   ├── Photo.ts           # Photo schema
│   ├── Video.ts           # Video schema
│   ├── Booking.ts         # Booking schema
│   └── Testimonial.ts     # Testimonial schema
└── types/                 # TypeScript type definitions
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Add environment variables in Vercel dashboard
   - Deploy automatically on push

### Environment Variables for Production

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bmp-photography
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-production-secret
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=your-secure-password
```

## 🔧 Customization

### Adding New Pages
1. Create a new folder in `src/app/`
2. Add a `page.tsx` file
3. Update navigation in `Header.tsx` and `Footer.tsx`

### Modifying Styles
- Edit Tailwind classes in components
- Customize colors in `tailwind.config.js`
- Add custom CSS in `globals.css`

### Database Models
- Add new models in `src/models/`
- Update API routes in `src/app/api/`
- Modify admin pages to manage new data

## 📝 API Endpoints

- `POST /api/contact` - Submit contact form
- `GET /api/auth/[...nextauth]` - NextAuth.js endpoints
- `GET /api/photos` - Get photos (future)
- `POST /api/photos` - Add photo (future)
- `PUT /api/photos/[id]` - Update photo (future)
- `DELETE /api/photos/[id]` - Delete photo (future)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@bmpphotography.com or create an issue in the repository.

---

**Built with ❤️ using Next.js and Tailwind CSS**