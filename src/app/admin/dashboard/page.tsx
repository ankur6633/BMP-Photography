'use client';

import { useEffect, useState } from 'react';
import { Camera, Calendar, MessageSquare, Clock, TrendingUp, Star, AlertCircle, Film } from 'lucide-react';

interface DashboardStats {
  overview: {
    totalPhotos: number;
    totalVideos: number;
    totalBookings: number;
    pendingBookings: number;
    totalTestimonials: number;
    approvedTestimonials: number;
  };
  bookingStatuses: Record<string, number>;
  recent: {
    bookings: Array<{
      _id: string;
      name: string;
      service: string;
      status: string;
      createdAt: string;
    }>;
    photos: Array<{
      _id: string;
      title: string;
      category: string;
      url: string;
      createdAt: string;
    }>;
    videos: Array<{
      _id: string;
      title: string;
      category: string;
      url: string;
      createdAt: string;
    }>;
  };
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/admin/dashboard');
        if (response.ok) {
          const data = await response.json();
          setStats(data.stats);
        } else {
          setError('Failed to fetch dashboard data');
        }
      } catch {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Photos',
      value: stats?.overview.totalPhotos || 0,
      icon: Camera,
      color: 'bg-blue-500',
      change: '+12%'
    },
    {
      title: 'Total Videos',
      value: stats?.overview.totalVideos || 0,
      icon: Film,
      color: 'bg-purple-500',
      change: '+8%'
    },
    {
      title: 'Total Bookings',
      value: stats?.overview.totalBookings || 0,
      icon: Calendar,
      color: 'bg-green-500',
      change: '+15%'
    },
    {
      title: 'Pending Bookings',
      value: stats?.overview.pendingBookings || 0,
      icon: Clock,
      color: 'bg-yellow-500',
      change: '+3%'
    },
    {
      title: 'Testimonials',
      value: stats?.overview.totalTestimonials || 0,
      icon: MessageSquare,
      color: 'bg-pink-500',
      change: '+20%'
    },
    {
      title: 'Approved Reviews',
      value: stats?.overview.approvedTestimonials || 0,
      icon: Star,
      color: 'bg-orange-500',
      change: '+18%'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-800">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      <div className="relative max-w-8xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg ring-4 ring-white/20 dark:ring-gray-700/20">
                <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 mt-1">
                  Welcome back, Admin! Here&apos;s what&apos;s happening today.
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="text-right">
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Last updated</p>
                <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
                  {new Date().toLocaleDateString()}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          {statCards.map((stat) => (
            <div key={stat.title} className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-white/20 dark:border-gray-700/50 overflow-hidden">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent dark:from-gray-700/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative flex flex-col space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl ${stat.color} group-hover:scale-110 transition-transform duration-300 shadow-lg ring-2 ring-white/20`}>
                    <stat.icon className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-xs sm:text-sm text-green-600 dark:text-green-400 font-semibold">{stat.change}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">vs last month</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 truncate mb-1">{stat.title}</p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {/* Recent Bookings */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white">Recent Bookings</h3>
              <a href="/admin/bookings" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-xs sm:text-sm font-medium transition-colors px-2 py-1 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20">
                View All
              </a>
            </div>
            <div className="space-y-2 sm:space-y-3">
              {stats?.recent.bookings?.slice(0, 5).map((booking) => (
                <div key={booking._id} className="flex items-center justify-between p-2 sm:p-3 lg:p-4 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg sm:rounded-xl hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors border border-gray-100/50 dark:border-gray-600/50">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0 shadow-sm">
                      <span className="text-white font-bold text-xs sm:text-sm">
                        {booking.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white truncate text-sm sm:text-base">{booking.name}</p>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">{booking.service}</p>
                    </div>
                  </div>
                  <div className="text-right ml-2 flex flex-col items-end">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
                      booking.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200'
                        : booking.status === 'confirmed'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-600/30 dark:text-gray-200'
                    }`}>
                      {booking.status}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )) || (
                <div className="text-center py-6 sm:py-8 text-gray-500 dark:text-gray-400">
                  <Calendar className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-3 sm:mb-4 text-gray-300 dark:text-gray-600" />
                  <p className="text-sm sm:text-base">No recent bookings</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Media */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 border border-white/20 dark:border-gray-700/50">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white">Recent Media</h3>
              <a href="/admin/gallery" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 text-xs sm:text-sm font-medium transition-colors px-2 py-1 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20">
                View All
              </a>
            </div>
            <div className="space-y-2 sm:space-y-3">
              {stats?.recent.photos?.slice(0, 3).map((photo) => (
                <div key={photo._id} className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4 p-2 sm:p-3 bg-gray-50/50 dark:bg-gray-700/50 rounded-lg sm:rounded-xl hover:bg-gray-100/50 dark:hover:bg-gray-600/50 transition-colors border border-gray-100/50 dark:border-gray-600/50">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Camera className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white truncate text-sm sm:text-base">{photo.title}</p>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 capitalize truncate">{photo.category}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(photo.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )) || (
                <div className="text-center py-6 sm:py-8 text-gray-500 dark:text-gray-400">
                  <Camera className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-3 sm:mb-4 text-gray-300 dark:text-gray-600" />
                  <p className="text-sm sm:text-base">No recent media</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 lg:p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <a href="/admin/upload" className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors border border-gray-100 dark:border-gray-600">
                <Camera className="h-5 w-5 mr-3 text-blue-500" />
                Upload New Media
              </a>
              <a href="/admin/bookings" className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors border border-gray-100 dark:border-gray-600">
                <Calendar className="h-5 w-5 mr-3 text-green-500" />
                Manage Bookings
              </a>
              <a href="/admin/testimonials" className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors border border-gray-100 dark:border-gray-600">
                <MessageSquare className="h-5 w-5 mr-3 text-purple-500" />
                Review Testimonials
              </a>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 lg:p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">System Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Database</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  Online
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Storage</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  Healthy
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">API</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  Active
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 lg:p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Performance</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                  <span>Server Load</span>
                  <span>45%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                  <span>Storage Used</span>
                  <span>2.3GB</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '23%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}