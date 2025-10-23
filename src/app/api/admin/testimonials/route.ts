import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Testimonial from '@/models/Testimonial';

// MongoDB query type
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type MongoQuery = Record<string, any>;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'all';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';

    let testimonials = [];
    let total = 0;

    try {
      const db = await connectDB();
      if (db) {
        // Database is available, fetch real data
        const query: MongoQuery = {};
        
        if (status !== 'all') {
          if (status === 'approved') {
            query.approved = true;
          } else if (status === 'pending') {
            query.approved = false;
          }
        }
        
        if (search) {
          query.$or = [
            { clientName: { $regex: search, $options: 'i' } },
            { quote: { $regex: search, $options: 'i' } }
          ];
        }

        const skip = (page - 1) * limit;
        
        [testimonials, total] = await Promise.all([
          Testimonial.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),
          Testimonial.countDocuments(query)
        ]);
      } else {
        throw new Error('Database not available');
      }
    } catch (dbError) {
      console.error('Database connection failed:', dbError);
      throw new Error('Database connection failed');
    }

    return NextResponse.json({
      testimonials,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return NextResponse.json(
      { error: 'Failed to fetch testimonials' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const { clientName, clientTitle, quote, rating, approved = false } = await request.json();

    if (!clientName || !quote) {
      return NextResponse.json({ error: 'Client name and quote are required' }, { status: 400 });
    }

    const testimonial = new Testimonial({
      clientName,
      clientTitle,
      quote,
      rating,
      approved
    });

    await testimonial.save();

    return NextResponse.json({ success: true, testimonial }, { status: 201 });

  } catch (error) {
    console.error('Error creating testimonial:', error);
    return NextResponse.json(
      { error: 'Failed to create testimonial' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    await connectDB();
    
    const { id, approved, clientName, clientTitle, quote, rating } = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'Testimonial ID is required' }, { status: 400 });
    }

    const updateData: MongoQuery = {};
    if (approved !== undefined) updateData.approved = approved;
    if (clientName) updateData.clientName = clientName;
    if (clientTitle !== undefined) updateData.clientTitle = clientTitle;
    if (quote) updateData.quote = quote;
    if (rating !== undefined) updateData.rating = rating;

    const testimonial = await Testimonial.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!testimonial) {
      return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, testimonial });

  } catch (error) {
    console.error('Error updating testimonial:', error);
    return NextResponse.json(
      { error: 'Failed to update testimonial' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Testimonial ID is required' }, { status: 400 });
    }

    const testimonial = await Testimonial.findByIdAndDelete(id);

    if (!testimonial) {
      return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Error deleting testimonial:', error);
    return NextResponse.json(
      { error: 'Failed to delete testimonial' },
      { status: 500 }
    );
  }
}
