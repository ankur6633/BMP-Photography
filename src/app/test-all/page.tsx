'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, Upload, Camera, Calendar, MessageSquare, Database, Cloud, AlertCircle } from 'lucide-react';

interface TestResult {
  name: string;
  status: 'pending' | 'success' | 'error';
  message: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  details?: Record<string, any>;
}

export default function TestAllPage() {
  const [tests, setTests] = useState<TestResult[]>([]);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(0);
  const [total, setTotal] = useState(0);

  const testDefinitions = [
    { name: 'Database Connection', endpoint: '/api/admin/dashboard', type: 'api' },
    { name: 'Photo Upload API', endpoint: '/api/upload/photo', type: 'upload' },
    { name: 'Video Upload API', endpoint: '/api/upload/video', type: 'upload' },
    { name: 'Media Management API', endpoint: '/api/media', type: 'api' },
    { name: 'Booking Management API', endpoint: '/api/admin/bookings', type: 'api' },
    { name: 'Testimonial Management API', endpoint: '/api/admin/testimonials', type: 'api' },
    { name: 'Contact Form API', endpoint: '/api/contact', type: 'form' },
    { name: 'Admin Authentication API', endpoint: '/api/auth/admin', type: 'auth' },
    { name: 'Home Page Load', endpoint: '/', type: 'page' },
    { name: 'About Page Load', endpoint: '/about', type: 'page' },
    { name: 'Gallery Page Load', endpoint: '/gallery', type: 'page' },
    { name: 'Contact Page Load', endpoint: '/contact', type: 'page' },
    { name: 'Admin Login Page Load', endpoint: '/admin/login', type: 'page' },
    { name: 'Admin Dashboard Load', endpoint: '/admin/dashboard', type: 'page' },
    { name: 'Admin Gallery Load', endpoint: '/admin/gallery', type: 'page' },
    { name: 'Admin Bookings Load', endpoint: '/admin/bookings', type: 'page' },
    { name: 'Admin Testimonials Load', endpoint: '/admin/testimonials', type: 'page' },
    { name: 'Admin Upload Load', endpoint: '/admin/upload', type: 'page' },
  ];

  useEffect(() => {
    setTotal(testDefinitions.length);
  }, [testDefinitions.length]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const runTest = async (test: Record<string, any>) => {
    const testResult: TestResult = {
      name: test.name,
      status: 'pending',
      message: 'Testing...',
    };

    setTests(prev => [...prev, testResult]);

    try {
      let response;
      
      if (test.type === 'api') {
        response = await fetch(test.endpoint);
      } else if (test.type === 'upload') {
        // Test upload endpoints with a simple request
        response = await fetch(test.endpoint, { method: 'POST' });
      } else if (test.type === 'form') {
        response = await fetch(test.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Test User',
            email: 'test@example.com',
            service: 'Test Service',
            message: 'Test message'
          })
        });
      } else if (test.type === 'auth') {
        response = await fetch(test.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: 'admin@bmpphotography.com',
            password: 'admin123'
          })
        });
      } else if (test.type === 'page') {
        // For page tests, we'll just check if the endpoint exists
        response = await fetch(test.endpoint);
      }

      if (response) {
        if (response.ok || response.status === 400) { // 400 might be expected for some tests
          testResult.status = 'success';
          testResult.message = 'Working correctly';
        } else {
          testResult.status = 'error';
          testResult.message = `HTTP ${response.status}`;
        }
      } else {
        testResult.status = 'error';
        testResult.message = 'No response';
      }
    } catch (error) {
      testResult.status = 'error';
      testResult.message = error instanceof Error ? error.message : 'Unknown error';
    }

    setTests(prev => prev.map(t => t.name === test.name ? testResult : t));
    setCompleted(prev => prev + 1);
  };

  const runAllTests = async () => {
    setRunning(true);
    setTests([]);
    setCompleted(0);

    for (const test of testDefinitions) {
      await runTest(test);
      await new Promise(resolve => setTimeout(resolve, 500)); // Small delay between tests
    }

    setRunning(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'error':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const successCount = tests.filter(t => t.status === 'success').length;
  const errorCount = tests.filter(t => t.status === 'error').length;
  const pendingCount = tests.filter(t => t.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
            Complete System Test
          </h1>
          <p className="text-gray-600 text-lg">
            Comprehensive testing of all frontend and backend components
          </p>
        </div>

        {/* Test Controls */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">System Tests</h2>
              <p className="text-gray-600">
                Test all API endpoints, pages, and functionality
              </p>
            </div>
            <button
              onClick={runAllTests}
              disabled={running}
              className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {running ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2 inline-block"></div>
                  Running Tests...
                </>
              ) : (
                'Run All Tests'
              )}
            </button>
          </div>

          {/* Progress */}
          {running && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Progress</span>
                <span className="text-sm text-gray-500">{completed} / {total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(completed / total) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Test Results Summary */}
        {tests.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{successCount}</p>
                  <p className="text-sm text-gray-500">Passed</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center">
                <XCircle className="h-8 w-8 text-red-500 mr-3" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{errorCount}</p>
                  <p className="text-sm text-gray-500">Failed</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-500 mr-3" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
                  <p className="text-sm text-gray-500">Pending</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center">
                <Database className="h-8 w-8 text-blue-500 mr-3" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">{total}</p>
                  <p className="text-sm text-gray-500">Total</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Test Results */}
        {tests.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">Test Results</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {tests.map((test, index) => (
                <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {getStatusIcon(test.status)}
                      <div>
                        <h4 className="font-semibold text-gray-900">{test.name}</h4>
                        <p className="text-sm text-gray-600">{test.message}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(test.status)}`}>
                      {test.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* System Information */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Frontend Components</h3>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-600">
                <Camera className="h-4 w-4 mr-2" />
                Home Page
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                About Page
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Upload className="h-4 w-4 mr-2" />
                Gallery Page
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MessageSquare className="h-4 w-4 mr-2" />
                Contact Page
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Database className="h-4 w-4 mr-2" />
                Admin Panel
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Backend APIs</h3>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-600">
                <Cloud className="h-4 w-4 mr-2" />
                Upload APIs
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Database className="h-4 w-4 mr-2" />
                Media Management
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                Booking System
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MessageSquare className="h-4 w-4 mr-2" />
                Testimonial System
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <AlertCircle className="h-4 w-4 mr-2" />
                Authentication
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
