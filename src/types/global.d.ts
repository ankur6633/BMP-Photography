import { Mongoose } from 'mongoose';
import { DefaultSession, User as NextAuthUser } from 'next-auth';
import { JWT as NextAuthJWT } from 'next-auth/jwt';

declare global {
  var mongoose: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  };
}

declare module 'next-auth' {
  interface Session extends DefaultSession {
    user: DefaultSession['user'] & {
      id: string;
      role?: string;
    };
  }

  interface User extends NextAuthUser {
    role?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends NextAuthJWT {
    role?: string;
  }
}
