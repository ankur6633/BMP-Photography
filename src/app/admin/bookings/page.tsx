'use client';

import { useState } from 'react';
import { Calendar, Clock, User, MapPin, CheckCircle, XCircle, AlertCircle, Search, Eye, Edit, MessageSquare } from 'lucide-react';

export default function AdminBookingsPage() {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<typeof bookings[0] | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'view', 'edit', 'message'

  const statusOptions = [
    { id: 'all', name: 'All Bookings', count: 23, color: 'gray' },
    { id: 'pending', name: 'Pending', count: 5, color: 'yellow' },
    { id: 'confirmed', name: 'Confirmed', count: 12, color: 'green' },
    { id: 'completed', name: 'Completed', count: 4, color: 'blue' },
    { id: 'cancelled', name: 'Cancelled', count: 2, color: 'red' },
  ];

  // Mock data - in a real app, this would come from your database
  const bookings = [
    {
      id: 1,
      name: 'John & Sarah Johnson',
      email: 'john.sarah@email.com',
      phone: '+1 (555) 123-4567',
      service: 'Wedding Photography',
      date: '2024-02-14',
      time: '2:00 PM',
      location: 'Garden Venue, Downtown',
      status: 'confirmed',
      message: 'We are so excited for our wedding day! Looking forward to working with you.',
      createdAt: '2024-01-15',
      budget: '$2,500',
    },
    {
      id: 2,
      name: 'Mike Chen',
      email: 'mike.chen@company.com',
      phone: '+1 (555) 987-6543',
      service: 'Commercial Photography',
      date: '2024-02-10',
      time: '10:00 AM',
      location: 'Office Building, Business District',
      status: 'pending',
      message: 'Need professional headshots for our team of 15 people.',
      createdAt: '2024-01-14',
      budget: '$800',
    },
    {
      id: 3,
      name: 'The Rodriguez Family',
      email: 'maria.rodriguez@email.com',
      phone: '+1 (555) 456-7890',
      service: 'Family Portrait',
      date: '2024-02-08',
      time: '3:00 PM',
      location: 'Central Park',
      status: 'completed',
      message: 'Annual family photos with our two kids. Outdoor session preferred.',
      createdAt: '2024-01-13',
      budget: '$400',
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily.davis@email.com',
      phone: '+1 (555) 321-0987',
      service: 'Portrait Photography',
      date: '2024-02-05',
      time: '1:00 PM',
      location: 'Studio Session',
      status: 'confirmed',
      message: 'Professional headshots for my LinkedIn profile and business website.',
      createdAt: '2024-01-12',
      budget: '$300',
    },
    {
      id: 5,
      name: 'David & Lisa Thompson',
      email: 'david.thompson@email.com',
      phone: '+1 (555) 654-3210',
      service: 'Wedding Photography',
      date: '2024-02-20',
      time: '4:00 PM',
      location: 'Beach Resort, Coastal',
      status: 'pending',
      message: 'Beach wedding ceremony and reception. Need both ceremony and party coverage.',
      createdAt: '2024-01-11',
      budget: '$3,200',
    },
  ];

  const filteredBookings = bookings.filter(booking => {
    const matchesStatus = selectedStatus === 'all' || booking.status === selectedStatus;
    const matchesSearch = 
      booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.service.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleAction = (booking: typeof bookings[0], action: string) => {
    setSelectedBooking(booking);
    setModalType(action);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedBooking(null);
    setModalType('');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      case 'cancelled':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Booking Management
            </h1>
            <p className="text-gray-600 mt-2 text-lg">Manage client inquiries and booking requests.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Total Bookings</p>
              <p className="text-2xl font-bold text-gray-900">{bookings.length}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <Calendar className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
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
                status.color === 'blue' ? 'from-blue-400 to-cyan-500' :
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
              placeholder="Search bookings..."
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
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
        <div className="px-8 py-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Client Bookings</h2>
          <p className="text-gray-600 mt-1">Manage and respond to client booking requests</p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-8 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-8 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-8 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-8 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-8 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Budget
                </th>
                <th className="px-8 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4">
                        <span className="text-white font-bold text-lg">
                          {booking.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{booking.name}</div>
                        <div className="text-sm text-gray-500">{booking.email}</div>
                        <div className="text-sm text-gray-500">{booking.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{booking.service}</div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {booking.location}
                    </div>
                  </td>
                  <td className="px-8 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{booking.date}</div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {booking.time}
                    </div>
                  </td>
                  <td className="px-8 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(booking.status)}`}>
                      {getStatusIcon(booking.status)}
                      <span className="ml-1 capitalize">{booking.status}</span>
                    </span>
                  </td>
                  <td className="px-8 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {booking.budget}
                  </td>
                  <td className="px-8 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleAction(booking, 'view')}
                        className="text-gray-400 hover:text-blue-500 transition-colors p-1 rounded hover:bg-blue-50"
                        title="View Details"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                      <button 
                        onClick={() => handleAction(booking, 'edit')}
                        className="text-gray-400 hover:text-yellow-500 transition-colors p-1 rounded hover:bg-yellow-50"
                        title="Edit Booking"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button 
                        onClick={() => handleAction(booking, 'message')}
                        className="text-gray-400 hover:text-green-500 transition-colors p-1 rounded hover:bg-green-50"
                        title="Send Message"
                      >
                        <MessageSquare className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
          <div className="space-y-4">
            <button className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
              <Calendar className="h-5 w-5 mr-3 text-yellow-500" />
              View Calendar
            </button>
            <button className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
              <MessageSquare className="h-5 w-5 mr-3 text-blue-500" />
              Send Bulk Email
            </button>
            <button className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
              <User className="h-5 w-5 mr-3 text-green-500" />
              Add New Client
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
              <p>New booking from John & Sarah Johnson</p>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
              <p>Mike Chen confirmed his session</p>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
              <p>Emily Davis requested reschedule</p>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
              <p>David & Lisa Thompson completed</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Upcoming Sessions</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-gray-900">Wedding Photography</p>
                <p className="text-xs text-gray-500">Feb 14, 2:00 PM</p>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-gray-900">Commercial Session</p>
                <p className="text-xs text-gray-500">Feb 10, 10:00 AM</p>
              </div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-gray-900">Portrait Session</p>
                <p className="text-xs text-gray-500">Feb 5, 1:00 PM</p>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {modalType === 'view' && 'Booking Details'}
                  {modalType === 'edit' && 'Edit Booking'}
                  {modalType === 'message' && 'Send Message'}
                </h3>
                <button 
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              {modalType === 'view' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Client Information</h4>
                      <div className="space-y-2">
                        <p><span className="font-medium">Name:</span> {selectedBooking.name}</p>
                        <p><span className="font-medium">Email:</span> {selectedBooking.email}</p>
                        <p><span className="font-medium">Phone:</span> {selectedBooking.phone}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Booking Details</h4>
                      <div className="space-y-2">
                        <p><span className="font-medium">Service:</span> {selectedBooking.service}</p>
                        <p><span className="font-medium">Date:</span> {selectedBooking.date}</p>
                        <p><span className="font-medium">Time:</span> {selectedBooking.time}</p>
                        <p><span className="font-medium">Location:</span> {selectedBooking.location}</p>
                        <p><span className="font-medium">Budget:</span> {selectedBooking.budget}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Message</h4>
                    <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{selectedBooking.message}</p>
                  </div>
                </div>
              )}

              {modalType === 'edit' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400">
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                      <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Add any notes about this booking..."></textarea>
                  </div>
                </div>
              )}

              {modalType === 'message' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                    <input type="email" value={selectedBooking.email} readOnly className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Booking confirmation..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea rows={6} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Type your message here..."></textarea>
                  </div>
                </div>
              )}

              <div className="flex justify-end space-x-4 mt-8">
                <button 
                  onClick={closeModal}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold rounded-lg hover:from-yellow-300 hover:to-orange-400 transition-all">
                  {modalType === 'view' && 'Close'}
                  {modalType === 'edit' && 'Save Changes'}
                  {modalType === 'message' && 'Send Message'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}