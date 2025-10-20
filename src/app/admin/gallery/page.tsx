'use client';

import { useState } from 'react';
import { Camera, Plus, Edit, Trash2, Upload, Search, Grid, List, Eye, Download } from 'lucide-react';
import Image from 'next/image';

export default function AdminGalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Photos', count: 156 },
    { id: 'portraits', name: 'Portraits', count: 45 },
    { id: 'weddings', name: 'Weddings', count: 32 },
    { id: 'events', name: 'Events', count: 28 },
    { id: 'commercial', name: 'Commercial', count: 51 },
  ];

  // Mock data with reliable photo URLs
  const photos = [
    { id: 1, title: 'Garden Wedding Ceremony', category: 'weddings', url: 'https://picsum.photos/800/600?random=21', uploadDate: '2024-01-15', size: '2.4 MB', views: 124 },
    { id: 2, title: 'Family Portrait Session', category: 'portraits', url: 'https://picsum.photos/800/600?random=22', uploadDate: '2024-01-14', size: '1.8 MB', views: 89 },
    { id: 3, title: 'Corporate Gala Event', category: 'events', url: 'https://picsum.photos/800/600?random=23', uploadDate: '2024-01-13', size: '3.2 MB', views: 156 },
    { id: 4, title: 'Product Showcase', category: 'commercial', url: 'https://picsum.photos/800/600?random=24', uploadDate: '2024-01-12', size: '2.1 MB', views: 203 },
    { id: 5, title: 'Engagement Session', category: 'weddings', url: 'https://picsum.photos/800/600?random=25', uploadDate: '2024-01-11', size: '2.7 MB', views: 98 },
    { id: 6, title: 'Senior Portrait', category: 'portraits', url: 'https://picsum.photos/800/600?random=26', uploadDate: '2024-01-10', size: '1.9 MB', views: 67 },
    { id: 7, title: 'Birthday Celebration', category: 'events', url: 'https://picsum.photos/800/600?random=27', uploadDate: '2024-01-09', size: '2.8 MB', views: 134 },
    { id: 8, title: 'Brand Photography', category: 'commercial', url: 'https://picsum.photos/800/600?random=28', uploadDate: '2024-01-08', size: '2.3 MB', views: 187 },
    { id: 9, title: 'Maternity Session', category: 'portraits', url: 'https://picsum.photos/800/600?random=29', uploadDate: '2024-01-07', size: '2.0 MB', views: 145 },
    { id: 10, title: 'Beach Wedding', category: 'weddings', url: 'https://picsum.photos/800/600?random=30', uploadDate: '2024-01-06', size: '3.1 MB', views: 178 },
    { id: 11, title: 'Graduation Ceremony', category: 'events', url: 'https://picsum.photos/800/600?random=31', uploadDate: '2024-01-05', size: '2.5 MB', views: 92 },
    { id: 12, title: 'Fashion Photography', category: 'commercial', url: 'https://picsum.photos/800/600?random=32', uploadDate: '2024-01-04', size: '2.2 MB', views: 156 },
  ];

  const filteredPhotos = photos.filter(photo => {
    const matchesCategory = selectedCategory === 'all' || photo.category === selectedCategory;
    const matchesSearch = photo.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Gallery Management
            </h1>
            <p className="text-gray-600 mt-2 text-lg">Manage your photo collection and showcase your best work.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Total Photos</p>
              <p className="text-2xl font-bold text-gray-900">{photos.length}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <Camera className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {categories.slice(1).map((category) => (
          <div key={category.id} className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{category.name}</p>
                <p className="text-3xl font-bold text-gray-900">{category.count}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Camera className="h-6 w-6 text-white" />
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
              placeholder="Search photos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* View Mode & Actions */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-xl transition-all duration-300 ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-105'
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-xl transition-all duration-300 ${
                  viewMode === 'list'
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-105'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>

            <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25">
              <Plus className="h-5 w-5 mr-2" />
              Upload Photos
            </button>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
        <div className="px-8 py-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Photo Collection</h2>
          <p className="text-gray-600 mt-1">Manage and organize your photography portfolio</p>
        </div>

        <div className="p-8">
          {filteredPhotos.length === 0 ? (
            <div className="text-center py-16">
              <Camera className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No photos found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            <div className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                : 'space-y-4'
            }>
              {filteredPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 ${
                    viewMode === 'list' ? 'flex items-center' : ''
                  }`}
                >
                  <div className={`relative overflow-hidden ${
                    viewMode === 'list' ? 'w-32 h-24' : 'aspect-square'
                  }`}>
                    <Image
                      src={photo.url}
                      alt={photo.title}
                      fill={viewMode !== 'list'}
                      width={viewMode === 'list' ? 128 : undefined}
                      height={viewMode === 'list' ? 96 : undefined}
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                      sizes={viewMode === 'list' ? '128px' : '(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 300px'}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const fallback = target.nextElementSibling as HTMLElement;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center" style={{ display: 'none' }}>
                      <Camera className="h-16 w-16 text-gray-400" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                        <Eye className="h-4 w-4 text-white" />
                      </button>
                      <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                        <Download className="h-4 w-4 text-white" />
                      </button>
                    </div>
                  </div>
                  
                  <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 truncate">{photo.title}</h3>
                      <div className="flex space-x-1 ml-2">
                        <button className="p-1 text-gray-400 hover:text-yellow-500 transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 capitalize mb-2">{photo.category}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{photo.uploadDate}</span>
                      <span>{photo.size}</span>
                      <span>{photo.views} views</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal Placeholder */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Upload className="h-10 w-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Quick Upload</h3>
          <p className="text-gray-600 mb-6">Drag and drop your photos here or click to browse</p>
          <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25">
            <Upload className="h-5 w-5 mr-2" />
            Choose Files
          </button>
        </div>
      </div>
    </div>
  );
}