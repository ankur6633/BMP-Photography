'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Camera, Grid, List, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'portraits', name: 'Portraits' },
    { id: 'weddings', name: 'Weddings' },
    { id: 'events', name: 'Events' },
    { id: 'commercial', name: 'Commercial' },
  ];

  // Dummy data with reliable photo URLs
  const photos = [
    { id: 1, category: 'portraits', title: 'Elegant Portrait Session', url: 'https://picsum.photos/800/600?random=1' },
    { id: 2, category: 'weddings', title: 'Garden Wedding Ceremony', url: 'https://picsum.photos/800/600?random=2' },
    { id: 3, category: 'events', title: 'Corporate Gala Event', url: 'https://picsum.photos/800/600?random=3' },
    { id: 4, category: 'commercial', title: 'Product Showcase', url: 'https://picsum.photos/800/600?random=4' },
    { id: 5, category: 'portraits', title: 'Family Portrait Session', url: 'https://picsum.photos/800/600?random=5' },
    { id: 6, category: 'weddings', title: 'Wedding Reception', url: 'https://picsum.photos/800/600?random=6' },
    { id: 7, category: 'events', title: 'Birthday Celebration', url: 'https://picsum.photos/800/600?random=7' },
    { id: 8, category: 'commercial', title: 'Professional Headshot', url: 'https://picsum.photos/800/600?random=8' },
    { id: 9, category: 'portraits', title: 'Senior Portrait', url: 'https://picsum.photos/800/600?random=9' },
    { id: 10, category: 'weddings', title: 'Engagement Session', url: 'https://picsum.photos/800/600?random=10' },
    { id: 11, category: 'events', title: 'Anniversary Party', url: 'https://picsum.photos/800/600?random=11' },
    { id: 12, category: 'commercial', title: 'Brand Photography', url: 'https://picsum.photos/800/600?random=12' },
    { id: 13, category: 'portraits', title: 'Maternity Session', url: 'https://picsum.photos/800/600?random=13' },
    { id: 14, category: 'weddings', title: 'Beach Wedding', url: 'https://picsum.photos/800/600?random=14' },
    { id: 15, category: 'events', title: 'Graduation Ceremony', url: 'https://picsum.photos/800/600?random=15' },
    { id: 16, category: 'commercial', title: 'Fashion Photography', url: 'https://picsum.photos/800/600?random=16' },
  ];

  const filteredPhotos = selectedCategory === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <Camera className="h-5 w-5 mr-2 text-yellow-400" />
              <span className="text-sm font-medium">Portfolio Gallery</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent animate-gradient">
                Visual
              </span>
              <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent animate-gradient delay-300">
                Stories
              </span>
            </h1>
            
                <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
                  Every image is a moment frozen in time, a story waiting to be told.
                  <span className="text-yellow-400 font-semibold"> Explore our collection</span> of
                  breathtaking photography that captures life&apos;s most precious moments.
                </p>
          </div>
        </div>
      </section>

      {/* Gallery Controls */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg transform scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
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
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPhotos.length === 0 ? (
            <div className="text-center py-16">
              <Camera className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No photos found</h3>
              <p className="text-gray-500">Try selecting a different category to see more photos.</p>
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
                  className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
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
                    <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                      <h3 className="font-semibold text-lg mb-1">{photo.title}</h3>
                      <p className="text-sm text-gray-200 capitalize">{photo.category}</p>
                    </div>
                  </div>
                  <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                    <h3 className="font-semibold text-gray-900 mb-1">{photo.title}</h3>
                    <p className="text-sm text-gray-500 capitalize">{photo.category}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Love What You See?
          </h2>
              <p className="text-xl text-gray-300 mb-8">
                Let&apos;s create something beautiful together. Book your photography session today.
              </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-full hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25"
          >
            Book Your Session
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
