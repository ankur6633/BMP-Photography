import Link from 'next/link';
import { Camera, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
        <footer className="bg-gradient-to-br from-slate-900 via-gray-900 to-black dark:from-gray-900 dark:via-gray-800 dark:to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.1) 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mr-4">
                <Camera className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">BMP Photography</h3>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-md">
                  Capturing life&apos;s precious moments with professional photography services.
              Specializing in portraits, events, and commercial photography that tells your unique story.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center text-gray-300">
                <Mail className="h-5 w-5 mr-3 text-yellow-400" />
                <span>s9.subo@gmail.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="h-5 w-5 mr-3 text-yellow-400" />
                <span>+91 (748) 8770476</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin className="h-5 w-5 mr-3 text-yellow-400" />
                <span>Noida , Uttar Pradesh , India , 201301</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-yellow-400 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-yellow-400 transition-colors duration-200">
                  About
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-300 hover:text-yellow-400 transition-colors duration-200">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-yellow-400 transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              <li>
                <span className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 cursor-pointer">
                  Portrait Photography
                </span>
              </li>
              <li>
                <span className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 cursor-pointer">
                  Event Photography
                </span>
              </li>
              <li>
                <span className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 cursor-pointer">
                  Commercial Photography
                </span>
              </li>
              <li>
                <span className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 cursor-pointer">
                  Wedding Photography
                </span>
              </li>
              <li>
                <span className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 cursor-pointer">
                  Family Sessions
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} BMP Photography. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
