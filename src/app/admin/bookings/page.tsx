'use client';

import { useState, useEffect, useCallback } from 'react';
import { Calendar, Search, Eye, Trash2, CheckCircle, XCircle, Clock, Mail, Phone } from 'lucide-react';

interface Booking {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  service: string;
  preferredDate?: string;
  message: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingNotes, setEditingNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  const statusOptions = [
    { id: 'all', name: 'All Bookings', color: 'gray' },
    { id: 'pending', name: 'Pending', color: 'yellow' },
    { id: 'confirmed', name: 'Confirmed', color: 'green' },
    { id: 'completed', name: 'Completed', color: 'blue' },
    { id: 'cancelled', name: 'Cancelled', color: 'red' },
  ];

  const fetchBookings = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (selectedStatus !== 'all') params.append('status', selectedStatus);
      if (searchTerm) params.append('search', searchTerm);
      
      const response = await fetch(`/api/admin/bookings?${params}`);
      if (response.ok) {
        const data = await response.json();
        setBookings(data.bookings || []);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedStatus, searchTerm]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const updateBookingStatus = async (id: string, status: string, notes?: string) => {
    try {
      setUpdating(true);
      const response = await fetch('/api/admin/bookings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status, notes }),
      });

      if (response.ok) {
        setBookings(bookings.map(booking => 
          booking._id === id 
            ? { ...booking, status: status as 'pending' | 'confirmed' | 'completed' | 'cancelled', notes: notes || booking.notes }
            : booking
        ));
        setShowModal(false);
        setSelectedBooking(null);
      }
    } catch (error) {
      console.error('Error updating booking:', error);
    } finally {
      setUpdating(false);
    }
  };

  const deleteBooking = async (id: string) => {
    if (!confirm('Are you sure you want to delete this booking?')) return;
    
    try {
      const response = await fetch(`/api/admin/bookings?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setBookings(bookings.filter(booking => booking._id !== id));
      }
    } catch (error) {
      console.error('Error deleting booking:', error);
    }
  };

  const openBookingModal = (booking: Booking) => {
    setSelectedBooking(booking);
    setEditingNotes(booking.notes || '');
    setShowModal(true);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200',
      confirmed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200',
      completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200',
      cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                    Bookings Management
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">Manage client bookings and inquiries</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{bookings.length}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Bookings</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 lg:p-6 border border-gray-100 dark:border-gray-700 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search bookings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* Status Filter */}
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((status) => (
                <button
                  key={status.id}
                  onClick={() => setSelectedStatus(status.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedStatus === status.id
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {status.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="bg-transparent rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
          {bookings.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-gray-800">
              <Calendar className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">No bookings found</h3>
              <p className="text-gray-500 dark:text-gray-400">No bookings match your current filters.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {bookings.map((booking) => (
                <div key={booking._id} className="p-4 lg:p-6 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4 min-w-0 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">
                          {booking.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">{booking.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{booking.service}</p>
                        <div className="flex flex-wrap items-center gap-4 mt-1">
                          <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            <span className="truncate">{booking.email}</span>
                          </span>
                          {booking.phone && (
                            <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                              <Phone className="h-3 w-3 mr-1" />
                              {booking.phone}
                            </span>
                          )}
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(booking.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between lg:justify-end gap-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                      
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => openBookingModal(booking)}
                          className="p-2 text-gray-400 hover:text-blue-500 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteBooking(booking._id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Booking Details Modal */}
        {showModal && selectedBooking && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-4 lg:p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">Booking Details</h3>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <XCircle className="h-6 w-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Client Info */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Client Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-600 dark:text-gray-400">Name</label>
                        <p className="font-medium text-gray-900 dark:text-white">{selectedBooking.name}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600 dark:text-gray-400">Email</label>
                        <p className="font-medium text-gray-900 dark:text-white">{selectedBooking.email}</p>
                      </div>
                      {selectedBooking.phone && (
                        <div>
                          <label className="text-sm text-gray-600 dark:text-gray-400">Phone</label>
                          <p className="font-medium text-gray-900 dark:text-white">{selectedBooking.phone}</p>
                        </div>
                      )}
                      <div>
                        <label className="text-sm text-gray-600 dark:text-gray-400">Service</label>
                        <p className="font-medium text-gray-900 dark:text-white">{selectedBooking.service}</p>
                      </div>
                      {selectedBooking.preferredDate && (
                        <div>
                          <label className="text-sm text-gray-600 dark:text-gray-400">Preferred Date</label>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {new Date(selectedBooking.preferredDate).toLocaleDateString()}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">Message</label>
                    <p className="mt-1 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 rounded-lg p-3">{selectedBooking.message}</p>
                  </div>

                  {/* Admin Notes */}
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">Admin Notes</label>
                    <textarea
                      value={editingNotes}
                      onChange={(e) => setEditingNotes(e.target.value)}
                      className="w-full mt-1 border border-gray-300 dark:border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                      rows={3}
                      placeholder="Add notes about this booking..."
                    />
                  </div>

                  {/* Status Actions */}
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => updateBookingStatus(selectedBooking._id, 'confirmed', editingNotes)}
                      disabled={updating}
                      className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Confirm
                    </button>
                    <button
                      onClick={() => updateBookingStatus(selectedBooking._id, 'completed', editingNotes)}
                      disabled={updating}
                      className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
                    >
                      <Clock className="h-4 w-4 mr-2" />
                      Mark Complete
                    </button>
                    <button
                      onClick={() => updateBookingStatus(selectedBooking._id, 'cancelled', editingNotes)}
                      disabled={updating}
                      className="flex items-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}