import { NextRequest, NextResponse } from 'next/server';
import { sign } from 'jsonwebtoken';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@bmpphotography.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const JWT_SECRET = process.env.NEXTAUTH_SECRET || 'your-secret-key';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Simple admin authentication (in production, use proper authentication)
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const token = sign(
        { 
          email: ADMIN_EMAIL,
          role: 'admin',
          id: 'admin-1'
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      return NextResponse.json({
        success: true,
        token,
        user: {
          email: ADMIN_EMAIL,
          role: 'admin',
          id: 'admin-1'
        }
      });
    }

    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    );

  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'No token provided' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    
    // In production, verify the JWT token properly
    // For now, we'll do a simple check
    if (token && token.length > 10) {
      return NextResponse.json({
        success: true,
        user: {
          email: ADMIN_EMAIL,
          role: 'admin',
          id: 'admin-1'
        }
      });
    }

    return NextResponse.json(
      { error: 'Invalid token' },
      { status: 401 }
    );

  } catch (error) {
    console.error('Token verification error:', error);
    return NextResponse.json(
      { error: 'Token verification failed' },
      { status: 500 }
    );
  }
}
