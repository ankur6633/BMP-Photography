'use client';

import { usePathname } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Skip authentication check for login page
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

      // For other admin pages, show the admin layout
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="flex">
            {/* Modern Sidebar */}
            <div className="w-72 bg-white shadow-2xl h-screen border-r border-gray-200 fixed left-0 top-0 z-50 overflow-y-auto">
          <div className="p-8 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">📷</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">BMP Photography</h1>
                <p className="text-sm text-gray-500">Admin Panel</p>
              </div>
            </div>
          </div>
          
          <nav className="p-6 space-y-2">
            <a href="/admin/dashboard" className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${pathname === '/admin/dashboard' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'}`}>
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
              </svg>
              Dashboard
            </a>
            
            <a href="/admin/gallery" className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${pathname === '/admin/gallery' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'}`}>
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Gallery
            </a>
            
            <a href="/admin/bookings" className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${pathname === '/admin/bookings' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'}`}>
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Bookings
            </a>
            
            <a href="/admin/testimonials" className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${pathname === '/admin/testimonials' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'}`}>
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Testimonials
            </a>
          </nav>
          
          <div className="absolute bottom-6 left-6 right-6">
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">Admin User</p>
                  <p className="text-xs text-gray-500">admin@bmpphotography.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
            <main className="flex-1 ml-72 overflow-auto">
              {children}
            </main>
      </div>
    </div>
  );
}
