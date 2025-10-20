'use client';

import { useState } from 'react';
import { MessageSquare, Star, CheckCircle, XCircle, Clock, Search, Eye, Edit, Trash2, Plus, ThumbsUp, ThumbsDown } from 'lucide-react';
import Image from 'next/image';

export default function AdminTestimonialsPage() {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const statusOptions = [
    { id: 'all', name: 'All Testimonials', count: 8, color: 'gray' },
    { id: 'approved', name: 'Approved', count: 4, color: 'green' },
    { id: 'pending', name: 'Pending', count: 3, color: 'yellow' },
    { id: 'rejected', name: 'Rejected', count: 1, color: 'red' },
  ];

  // Mock data - in a real app, this would come from your database
  const testimonials = [
    {
      id: 1,
      clientName: 'Sarah & John Johnson',
      clientTitle: 'Wedding Couple',
      quote: 'Absolutely incredible work! The team captured our wedding day perfectly. Every moment, every emotion, every detail was beautifully preserved. We couldn\'t be happier with the results.',
      rating: 5,
      status: 'approved',
      service: 'Wedding Photography',
      date: '2024-01-15',
      createdAt: '2024-01-10',
      featured: true,
    },
    {
      id: 2,
      clientName: 'The Rodriguez Family',
      clientTitle: 'Family Portrait',
      quote: 'Professional, creative, and so easy to work with! Our family portraits turned out better than we ever imagined. The kids actually enjoyed the session!',
      rating: 5,
      status: 'approved',
      service: 'Family Photography',
      date: '2024-01-12',
      createdAt: '2024-01-08',
      featured: true,
    },
    {
      id: 3,
      clientName: 'Mike Chen',
      clientTitle: 'CEO, Tech Startup',
      quote: 'Outstanding commercial photography that elevated our brand. The attention to detail and creative vision helped us stand out in the market. Highly recommended!',
      rating: 5,
      status: 'approved',
      service: 'Commercial Photography',
      date: '2024-01-10',
      createdAt: '2024-01-05',
      featured: false,
    },
    {
      id: 4,
      clientName: 'Emily Davis',
      clientTitle: 'Marketing Director',
      quote: 'The portrait session was amazing! The photographer made me feel so comfortable and confident. The final images exceeded all my expectations.',
      rating: 5,
      status: 'pending',
      service: 'Portrait Photography',
      date: '2024-01-08',
      createdAt: '2024-01-06',
      featured: false,
    },
    {
      id: 5,
      clientName: 'David Thompson',
      clientTitle: 'Event Organizer',
      quote: 'Great work on our corporate event! Professional, punctual, and delivered exactly what we needed. Will definitely book again for future events.',
      rating: 4,
      status: 'approved',
      service: 'Event Photography',
      date: '2024-01-05',
      createdAt: '2024-01-03',
      featured: false,
    },
    {
      id: 6,
      clientName: 'Lisa Martinez',
      clientTitle: 'Bride',
      quote: 'The engagement photos were stunning! We felt so natural and the photographer captured our love perfectly. Can\'t wait for the wedding photos!',
      rating: 5,
      status: 'pending',
      service: 'Engagement Photography',
      date: '2024-01-03',
      createdAt: '2024-01-01',
      featured: false,
    },
    {
      id: 7,
      clientName: 'John Smith',
      clientTitle: 'Corporate Client',
      quote: 'The photos were okay but not what I expected. The lighting was poor and the composition could have been better. Expected more for the price.',
      rating: 2,
      status: 'rejected',
      service: 'Corporate Photography',
      date: '2024-01-02',
      createdAt: '2023-12-30',
      featured: false,
    },
    {
      id: 8,
      clientName: 'Amanda Thompson',
      clientTitle: 'Maternity Client',
      quote: 'The maternity session was absolutely perfect! The photographer made me feel beautiful and confident during this special time. The photos are stunning and capture this precious moment perfectly.',
      rating: 5,
      status: 'pending',
      service: 'Maternity Photography',
      date: '2024-01-01',
      createdAt: '2023-12-28',
      featured: false,
    },
  ];

  const filteredTestimonials = testimonials.filter(testimonial => {
    const matchesStatus = selectedStatus === 'all' || testimonial.status === selectedStatus;
    const matchesSearch = 
      testimonial.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      testimonial.quote.toLowerCase().includes(searchTerm.toLowerCase()) ||
      testimonial.service.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <MessageSquare className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Testimonials Management
            </h1>
            <p className="text-gray-600 mt-2 text-lg">Manage client reviews and testimonials for your website.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Total Testimonials</p>
              <p className="text-2xl font-bold text-gray-900">{testimonials.length}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {statusOptions.map((status) => (
          <div key={status.id} className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{status.name}</p>
                <p className="text-3xl font-bold text-gray-900">{status.count}</p>
              </div>
              <div className={`w-12 h-12 bg-gradient-to-br ${
                status.color === 'yellow' ? 'from-yellow-400 to-orange-500' :
                status.color === 'green' ? 'from-green-400 to-emerald-500' :
                status.color === 'red' ? 'from-red-400 to-pink-500' :
                'from-gray-400 to-gray-500'
              } rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                {getStatusIcon(status.id)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search testimonials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Status Filter */}
          <div className="flex flex-wrap gap-2">
            {statusOptions.map((status) => (
              <button
                key={status.id}
                onClick={() => setSelectedStatus(status.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedStatus === status.id
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                }`}
              >
                {status.name} ({status.count})
              </button>
            ))}
          </div>

          {/* Add New Button */}
          <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25">
            <Plus className="h-5 w-5 mr-2" />
            Add Testimonial
          </button>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTestimonials.map((testimonial) => (
          <div key={testimonial.id} className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                  <Image
                    src={`https://picsum.photos/100/100?random=${testimonial.id + 400}`}
                    alt={testimonial.clientName}
                    width={100}
                    height={100}
                    className="object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center" style={{ display: 'none' }}>
                    <span className="text-white font-bold text-lg">
                      {testimonial.clientName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{testimonial.clientName}</h3>
                  <p className="text-sm text-gray-500">{testimonial.clientTitle}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(testimonial.status)}`}>
                  {getStatusIcon(testimonial.status)}
                  <span className="ml-1 capitalize">{testimonial.status}</span>
                </span>
                {testimonial.featured && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 border border-yellow-200">
                    <Star className="h-3 w-3 mr-1" />
                    Featured
                  </span>
                )}
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center mb-3">
                {renderStars(testimonial.rating)}
                <span className="ml-2 text-sm text-gray-500">({testimonial.rating}/5)</span>
              </div>
              <blockquote className="text-gray-700 leading-relaxed italic">
                &quot;{testimonial.quote}&quot;
              </blockquote>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
              <div className="flex items-center">
                <span className="font-medium">{testimonial.service}</span>
              </div>
              <div className="flex items-center">
                <span>{testimonial.date}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                  <Eye className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-yellow-500 transition-colors">
                  <Edit className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
              <div className="flex space-x-2">
                {testimonial.status === 'pending' && (
                  <>
                    <button className="p-2 text-gray-400 hover:text-green-500 transition-colors">
                      <ThumbsUp className="h-5 w-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                      <ThumbsDown className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
          <div className="space-y-4">
            <button className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
              <CheckCircle className="h-5 w-5 mr-3 text-green-500" />
              Approve All Pending
            </button>
            <button className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
              <Star className="h-5 w-5 mr-3 text-yellow-500" />
              Manage Featured
            </button>
            <button className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
              <MessageSquare className="h-5 w-5 mr-3 text-blue-500" />
              Request Reviews
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
              <p>Sarah & John Johnson testimonial approved</p>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
              <p>Emily Davis submitted new review</p>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
              <p>Mike Chen testimonial featured</p>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
              <p>Lisa Martinez review pending approval</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Statistics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-gray-900">Average Rating</p>
                <p className="text-xs text-gray-500">Based on all reviews</p>
              </div>
              <div className="text-2xl font-bold text-yellow-500">4.8</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-gray-900">Featured Reviews</p>
                <p className="text-xs text-gray-500">Currently displayed</p>
              </div>
              <div className="text-2xl font-bold text-blue-500">3</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-gray-900">Pending Approval</p>
                <p className="text-xs text-gray-500">Awaiting review</p>
              </div>
              <div className="text-2xl font-bold text-yellow-500">3</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}