'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { 
  LayoutDashboard, 
  Camera, 
  Calendar, 
  MessageSquare, 
  LogOut,
  Home
} from 'lucide-react';

export default function AdminSidebar() {
  const pathname = usePathname();

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Gallery', href: '/admin/gallery', icon: Camera },
    { name: 'Bookings', href: '/admin/bookings', icon: Calendar },
    { name: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
  ];

  return (
    <div className="w-64 bg-white shadow-lg h-screen">
      <div className="p-6">
        <Link href="/" className="flex items-center space-x-2 text-gray-900 hover:text-yellow-600 transition-colors">
          <Home className="h-6 w-6" />
          <span className="text-lg font-bold">BMP Photography</span>
        </Link>
        <p className="text-sm text-gray-500 mt-1">Admin Panel</p>
      </div>

      <nav className="mt-6">
        <div className="px-3">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg mb-1 transition-colors ${
                  isActive
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="absolute bottom-0 w-64 p-6">
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
