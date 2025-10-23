import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Photo from '@/models/Photo';
import Video from '@/models/Video';
import Booking from '@/models/Booking';
import Testimonial from '@/models/Testimonial';

export async function GET() {
  try {
    // Try to connect to database, but provide demo data if not available
    let stats;
    
    try {
      const db = await connectDB();
      if (db) {
        // Database is available, fetch real data
        const [
          totalPhotos,
          totalVideos,
          totalBookings,
          pendingBookings,
          totalTestimonials,
          approvedTestimonials,
          recentBookings,
          recentPhotos,
          recentVideos
        ] = await Promise.all([
          Photo.countDocuments(),
          Video.countDocuments(),
          Booking.countDocuments(),
          Booking.countDocuments({ status: 'pending' }),
          Testimonial.countDocuments(),
          Testimonial.countDocuments({ approved: true }),
          Booking.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('name service status createdAt'),
          Photo.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('title category url createdAt'),
          Video.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('title category url createdAt')
        ]);

        // Calculate booking status distribution
        const bookingStatuses = await Booking.aggregate([
          {
            $group: {
              _id: '$status',
              count: { $sum: 1 }
            }
          }
        ]);

        const statusDistribution = bookingStatuses.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {} as Record<string, number>);

        // Calculate monthly stats for the last 6 months
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const monthlyBookings = await Booking.aggregate([
          {
            $match: {
              createdAt: { $gte: sixMonthsAgo }
            }
          },
          {
            $group: {
              _id: {
                year: { $year: '$createdAt' },
                month: { $month: '$createdAt' }
              },
              count: { $sum: 1 }
            }
          },
          {
            $sort: { '_id.year': 1, '_id.month': 1 }
          }
        ]);

        stats = {
          overview: {
            totalPhotos,
            totalVideos,
            totalBookings,
            pendingBookings,
            totalTestimonials,
            approvedTestimonials
          },
          bookingStatuses: statusDistribution,
          monthlyBookings,
          recent: {
            bookings: recentBookings,
            photos: recentPhotos,
            videos: recentVideos
          }
        };
      } else {
        throw new Error('Database not available');
      }
        } catch (dbError) {
          console.error('Database connection failed:', dbError);
          throw new Error('Database connection failed');
        }

    return NextResponse.json({ stats });

  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard statistics' },
      { status: 500 }
    );
  }
}
