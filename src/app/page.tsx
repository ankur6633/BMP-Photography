'use client';

import Link from 'next/link';
import { Camera, ArrowRight, Star, Play, Award, Users, Heart } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>
        
            {/* Floating Particles */}
            <div className="absolute inset-0">
              {[
                { left: '10%', top: '20%', delay: '0.5s', duration: '4s' },
                { left: '85%', top: '15%', delay: '1.2s', duration: '5s' },
                { left: '25%', top: '80%', delay: '0.8s', duration: '3.5s' },
                { left: '70%', top: '60%', delay: '2.1s', duration: '4.5s' },
                { left: '45%', top: '10%', delay: '1.8s', duration: '3.8s' },
                { left: '15%', top: '70%', delay: '0.3s', duration: '5.2s' },
                { left: '90%', top: '40%', delay: '2.5s', duration: '4.2s' },
                { left: '35%', top: '50%', delay: '1.5s', duration: '3.2s' },
                { left: '60%', top: '85%', delay: '0.9s', duration: '4.8s' },
                { left: '80%', top: '25%', delay: '2.3s', duration: '3.7s' },
                { left: '5%', top: '45%', delay: '1.7s', duration: '5.5s' },
                { left: '55%', top: '30%', delay: '0.6s', duration: '4.1s' },
                { left: '30%', top: '90%', delay: '2.0s', duration: '3.9s' },
                { left: '75%', top: '75%', delay: '1.3s', duration: '4.7s' },
                { left: '20%', top: '35%', delay: '0.4s', duration: '5.1s' },
                { left: '65%', top: '5%', delay: '2.4s', duration: '3.6s' },
                { left: '40%', top: '65%', delay: '1.1s', duration: '4.3s' },
                { left: '95%', top: '55%', delay: '0.7s', duration: '5.3s' },
                { left: '50%', top: '95%', delay: '1.9s', duration: '3.4s' },
                { left: '12%', top: '12%', delay: '2.2s', duration: '4.6s' }
              ].map((particle, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
                  style={{
                    left: particle.left,
                    top: particle.top,
                    animationDelay: particle.delay,
                    animationDuration: particle.duration
                  }}
                ></div>
              ))}
            </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <Camera className="h-5 w-5 mr-2 text-yellow-400" />
              <span className="text-sm font-medium">Professional Photography</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent animate-gradient">
                Capturing
              </span>
              <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent animate-gradient delay-300">
                Life&apos;s Magic
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Transform your precious moments into timeless masterpieces. 
              <span className="text-yellow-400 font-semibold"> Professional photography</span> that tells your unique story 
              with artistry, passion, and precision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/contact"
                className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-full hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25 flex items-center"
              >
                <span className="relative z-10">Book Your Session</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
              </Link>
              
              <Link
                href="/gallery"
                className="group px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm flex items-center"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                View Our Work
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(243, 244, 246, 0.3) 1px, transparent 0)`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-6">
              <Award className="h-4 w-4 mr-2" />
              Premium Services
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Crafting Visual
              <span className="block bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                Masterpieces
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From intimate portraits to grand celebrations, we transform moments into memories 
              with unparalleled artistry and technical excellence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Camera className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-yellow-600 transition-colors">
                  Portrait Photography
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Professional headshots, family portraits, and personal branding photos that capture your unique personality and tell your story.
                </p>
                <div className="flex items-center text-yellow-600 font-semibold group-hover:translate-x-2 transition-transform">
                  <span>Learn More</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </div>
            </div>
            
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/5 to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Heart className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">
                  Wedding Photography
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Capturing your special day with emotion, elegance, and artistry. Every moment, every detail, every feeling preserved forever.
                </p>
                <div className="flex items-center text-purple-600 font-semibold group-hover:translate-x-2 transition-transform">
                  <span>Learn More</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </div>
            </div>
            
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  Commercial Photography
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Professional product photography, business headshots, and marketing materials that elevate your brand and drive results.
                </p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                  <span>Learn More</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(251, 191, 36, 0.2) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-6">
              <Star className="h-4 w-4 mr-2" />
              Client Testimonials
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Our
              <span className="block bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                Clients Say
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Don&apos;t just take our word for it. Here&apos;s what our amazing clients have to say about their experience with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                &quot;Absolutely incredible work! The team captured our wedding day perfectly. Every moment, every emotion, every detail was beautifully preserved. We couldn&apos;t be happier with the results.&quot;
              </blockquote>
              <div className="flex items-center">
                <Image 
                  src="https://picsum.photos/100/100?random=101" 
                  alt="Sarah & John"
                  width={48}
                  height={48}
                  className="rounded-full object-cover mr-4"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4" style={{ display: 'none' }}>
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Sarah & John</p>
                  <p className="text-sm text-gray-500">Wedding Couple</p>
                </div>
              </div>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                &quot;Professional, creative, and so easy to work with! Our family portraits turned out better than we ever imagined. The kids actually enjoyed the session!&quot;
              </blockquote>
              <div className="flex items-center">
                <Image 
                  src="https://picsum.photos/100/100?random=102" 
                  alt="The Johnson Family"
                  width={48}
                  height={48}
                  className="rounded-full object-cover mr-4"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4" style={{ display: 'none' }}>
                  <span className="text-white font-bold text-lg">J</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">The Johnson Family</p>
                  <p className="text-sm text-gray-500">Family Portrait</p>
                </div>
              </div>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                &quot;Outstanding commercial photography that elevated our brand. The attention to detail and creative vision helped us stand out in the market. Highly recommended!&quot;
              </blockquote>
              <div className="flex items-center">
                <Image 
                  src="https://picsum.photos/100/100?random=103" 
                  alt="Mike Chen"
                  width={48}
                  height={48}
                  className="rounded-full object-cover mr-4"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4" style={{ display: 'none' }}>
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Mike Chen, CEO</p>
                  <p className="text-sm text-gray-500">Tech Startup</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Ready to Create
            <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent animate-gradient">
              Beautiful Memories?
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Let&apos;s discuss your photography needs and create something amazing together.
            <span className="text-yellow-400 font-semibold"> Your story deserves to be told beautifully.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/contact"
              className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-full hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25 flex items-center"
            >
              <span className="relative z-10">Get In Touch</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
            </Link>
            <Link
              href="/gallery"
              className="group px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm flex items-center"
            >
              <Camera className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}