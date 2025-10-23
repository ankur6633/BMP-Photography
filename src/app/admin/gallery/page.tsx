'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Camera, Plus, Trash2, Upload, Search, Grid, List, Star, X, AlertCircle } from 'lucide-react';

interface MediaItem {
  _id: string;
  title: string;
  category: string;
  url: string;
  featured?: boolean;
  createdAt: string;
  type: 'photo' | 'video';
}

export default function AdminGalleryPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  const categories = [
    { id: 'all', name: 'All Media', count: 0 },
    { id: 'portraits', name: 'Portraits', count: 0 },
    { id: 'weddings', name: 'Weddings', count: 0 },
    { id: 'events', name: 'Events', count: 0 },
    { id: 'commercial', name: 'Commercial', count: 0 },
    { id: 'other', name: 'Other', count: 0 },
  ];

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const response = await fetch('/api/media?type=all');
      if (response.ok) {
        const data = await response.json();
        const allMedia = [
          ...(data.photos || []).map((photo: MediaItem) => ({ ...photo, type: 'photo' as const })),
          ...(data.videos || []).map((video: MediaItem) => ({ ...video, type: 'video' as const }))
        ];
        setMedia(allMedia);
      }
    } catch (error) {
      console.error('Error fetching media:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteMedia = async (id: string) => {
    try {
      const response = await fetch(`/api/media?id=${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setMedia(media.filter(item => item._id !== id));
        setSelectedItems(selectedItems.filter(item => item !== id));
      }
    } catch (error) {
      console.error('Error deleting media:', error);
    }
  };

  const deleteSelected = async () => {
    try {
      for (const id of selectedItems) {
        await deleteMedia(id);
      }
      setSelectedItems([]);
      setShowDeleteModal(false);
    } catch (error) {
      console.error('Error deleting selected media:', error);
    }
  };

  const toggleFeatured = async (id: string) => {
    try {
      const response = await fetch('/api/media', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, featured: !media.find(item => item._id === id)?.featured }),
      });
      if (response.ok) {
        setMedia(media.map(item => 
          item._id === id ? { ...item, featured: !item.featured } : item
        ));
      }
    } catch (error) {
      console.error('Error updating featured status:', error);
    }
  };

  const filteredMedia = media.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedMedia = [...filteredMedia].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case 'title':
        return a.title.localeCompare(b.title);
      case 'featured':
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      default:
        return 0;
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading media...</p>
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
                  <Camera className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                    Media Gallery
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">Manage your photos and videos</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{media.length}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Media</p>
              </div>
              <a
                href="/admin/upload"
                className="flex items-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-xl hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25"
              >
                <Plus className="h-5 w-5 mr-2" />
                Upload Media
              </a>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 lg:p-6 border border-gray-100 dark:border-gray-700 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search media..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* View Mode and Sort */}
            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title A-Z</option>
                <option value="featured">Featured First</option>
              </select>

              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-yellow-400 text-white'
                      : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                  }`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 transition-colors ${
                    viewMode === 'list'
                      ? 'bg-yellow-400 text-white'
                      : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedItems.length > 0 && (
            <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                  {selectedItems.length} item{selectedItems.length > 1 ? 's' : ''} selected
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="flex items-center px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </button>
                  <button
                    onClick={() => setSelectedItems([])}
                    className="flex items-center px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Media Grid */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          {sortedMedia.length === 0 ? (
            <div className="text-center py-16">
              <Camera className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">No media found</h3>
              <p className="text-gray-500 dark:text-gray-500">Upload some photos or videos to get started.</p>
            </div>
          ) : (
            <div className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4 lg:p-6'
                : 'divide-y divide-gray-200 dark:divide-gray-700'
            }>
              {sortedMedia.map((item) => (
                <div
                  key={item._id}
                  className={`group relative ${
                    viewMode === 'list' ? 'flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-700' : 'bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1'
                  }`}
                >
                  {viewMode === 'grid' ? (
                    <>
                      <div className="aspect-square relative overflow-hidden">
                        <Image
                          src={item.url}
                          alt={item.title}
                          width={400}
                          height={400}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-2 left-2">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item._id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedItems([...selectedItems, item._id]);
                              } else {
                                setSelectedItems(selectedItems.filter(id => id !== item._id));
                              }
                            }}
                            className="w-4 h-4 text-yellow-400 bg-white rounded focus:ring-yellow-400"
                          />
                        </div>
                        <div className="absolute top-2 right-2 flex gap-2">
                          {item.featured && (
                            <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                              <Star className="h-3 w-3 text-white fill-current" />
                            </div>
                          )}
                          <div className="w-6 h-6 bg-white/80 rounded-full flex items-center justify-center">
                            {item.type === 'photo' ? (
                              <Camera className="h-3 w-3 text-gray-600" />
                            ) : (
                              <Upload className="h-3 w-3 text-gray-600" />
                            )}
                          </div>
                        </div>
                        <div className="absolute bottom-2 left-2 right-2 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                          <h3 className="font-semibold text-sm truncate">{item.title}</h3>
                          <p className="text-xs text-gray-200 capitalize">{item.category}</p>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">{item.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{item.category}</p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => toggleFeatured(item._id)}
                              className={`p-1 rounded ${
                                item.featured ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400'
                              }`}
                            >
                              <Star className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => deleteMedia(item._id)}
                              className="p-1 text-gray-400 hover:text-red-500 rounded"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                        {item.type === 'photo' ? (
                          <Camera className="h-6 w-6 text-gray-400" />
                        ) : (
                          <Upload className="h-6 w-6 text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">{item.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{item.category}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item._id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedItems([...selectedItems, item._id]);
                            } else {
                              setSelectedItems(selectedItems.filter(id => id !== item._id));
                            }
                          }}
                          className="w-4 h-4 text-yellow-400 bg-white rounded focus:ring-yellow-400"
                        />
                        <button
                          onClick={() => toggleFeatured(item._id)}
                          className={`p-2 rounded ${
                            item.featured ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400'
                          }`}
                        >
                          <Star className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteMedia(item._id)}
                          className="p-2 text-gray-400 hover:text-red-500 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center mb-4">
                <AlertCircle className="h-6 w-6 text-red-500 mr-3" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Delete Media</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Are you sure you want to delete {selectedItems.length} item{selectedItems.length > 1 ? 's' : ''}? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={deleteSelected}
                  className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}