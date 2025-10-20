import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Booking from '@/models/Booking';
import { z } from 'zod';

// Validation schema
const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  service: z.string().min(1, 'Service is required'),
  date: z.string().optional(),
  message: z.string().min(1, 'Message is required').max(1000, 'Message too long'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    const validatedData = contactSchema.parse(body);
    
    // Connect to database
    await connectDB();
    
    // Create new booking
    const booking = new Booking({
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      service: validatedData.service,
      preferredDate: validatedData.date ? new Date(validatedData.date) : undefined,
      message: validatedData.message,
      status: 'pending',
    });
    
    await booking.save();
    
    // In a real application, you would send an email notification here
    // await sendEmailNotification(booking);
    
    return NextResponse.json(
      { 
        message: 'Thank you for your inquiry! We will get back to you within 24 hours.',
        bookingId: booking._id 
      },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Contact form error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          message: 'Validation error',
          errors: error.issues 
        },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
