import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Photo from '@/models/Photo';
import Video from '@/models/Video';

// MongoDB query type
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type MongoQuery = Record<string, any>;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'all';
    const category = searchParams.get('category') || 'all';
    const featured = searchParams.get('featured');
    const limit = parseInt(searchParams.get('limit') || '50');
    const page = parseInt(searchParams.get('page') || '1');

    let photos = [];
    let videos = [];

    try {
      const db = await connectDB();
      if (db) {
        // Database is available, fetch real data
        const query: MongoQuery = {};
        
        if (category !== 'all') {
          query.category = category;
        }
        
        if (featured === 'true') {
          query.featured = true;
        }

        const skip = (page - 1) * limit;

        if (type === 'photos' || type === 'all') {
          photos = await Photo.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(type === 'photos' ? limit : Math.ceil(limit / 2));
          
          if (type === 'photos') {
            return NextResponse.json({ photos });
          }
        }

        if (type === 'videos' || type === 'all') {
          videos = await Video.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(type === 'videos' ? limit : Math.ceil(limit / 2));
          
          if (type === 'videos') {
            return NextResponse.json({ videos });
          }
        }

        if (type === 'all') {
          [photos, videos] = await Promise.all([
            Photo.find(query).sort({ createdAt: -1 }).limit(Math.ceil(limit / 2)),
            Video.find(query).sort({ createdAt: -1 }).limit(Math.ceil(limit / 2))
          ]);
        }
      } else {
        throw new Error('Database not available');
      }
    } catch (dbError) {
      console.error('Database connection failed:', dbError);
      throw new Error('Database connection failed');
    }

    return NextResponse.json({ photos, videos });

  } catch (error) {
    console.error('Error fetching media:', error);
    return NextResponse.json(
      { error: 'Failed to fetch media' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    await connectDB();
    
    const { id, type, updates } = await request.json();

    if (!id || !type) {
      return NextResponse.json({ error: 'ID and type are required' }, { status: 400 });
    }

    // const Model = type === 'photo' ? Photo : Video;
    let updatedItem;

    if (type === 'photo') {
      updatedItem = await Photo.findByIdAndUpdate(
        id,
        { ...updates, updatedAt: new Date() },
        { new: true }
      );
    } else {
      updatedItem = await Video.findByIdAndUpdate(
        id,
        { ...updates, updatedAt: new Date() },
        { new: true }
      );
    }

    if (!updatedItem) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, item: updatedItem });

  } catch (error) {
    console.error('Error updating media:', error);
    return NextResponse.json(
      { error: 'Failed to update media' },
      { status: 500 }
    );
  }
}
