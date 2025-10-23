'use client';

import { useState } from 'react';
import { Upload, CheckCircle, AlertCircle, Camera, Film } from 'lucide-react';

export default function TestUploadPage() {
  const [uploading, setUploading] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [result, setResult] = useState<Record<string, any> | null>(null);
  const [error, setError] = useState<string>('');

  const testPhotoUpload = async () => {
    setUploading(true);
    setError('');
    setResult(null);

    try {
      // Create a test image (1x1 pixel PNG)
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(0, 0, 1, 1);
      }
      
      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
        }, 'image/png');
      });

      const file = new File([blob], 'test-photo.png', { type: 'image/png' });
      
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', 'Test Photo');
      formData.append('category', 'other');

      const response = await fetch('/api/upload/photo', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (response.ok) {
        setResult({ type: 'photo', data });
      } else {
        setError(data.error || 'Upload failed');
      }
    } catch (err) {
      setError('Test failed: ' + (err as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const testVideoUpload = async () => {
    setUploading(true);
    setError('');
    setResult(null);

    try {
      // Create a test video (1x1 pixel, 1 second)
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#00FF00';
        ctx.fillRect(0, 0, 1, 1);
      }
      
      // For testing, we'll create a minimal video file
      const blob = new Blob(['test video content'], { type: 'video/mp4' });
      const file = new File([blob], 'test-video.mp4', { type: 'video/mp4' });
      
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', 'Test Video');
      formData.append('category', 'other');

      const response = await fetch('/api/upload/video', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (response.ok) {
        setResult({ type: 'video', data });
      } else {
        setError(data.error || 'Upload failed');
      }
    } catch (err) {
      setError('Test failed: ' + (err as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const testMediaFetch = async () => {
    try {
      const response = await fetch('/api/media?type=all');
      const data = await response.json();
      setResult({ type: 'media', data });
    } catch (err) {
      setError('Fetch failed: ' + (err as Error).message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Upload System Test</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <button
              onClick={testPhotoUpload}
              disabled={uploading}
              className="flex items-center justify-center px-6 py-4 bg-blue-500 text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Camera className="h-5 w-5 mr-2" />
              Test Photo Upload
            </button>
            
            <button
              onClick={testVideoUpload}
              disabled={uploading}
              className="flex items-center justify-center px-6 py-4 bg-green-500 text-white rounded-xl hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Film className="h-5 w-5 mr-2" />
              Test Video Upload
            </button>
            
            <button
              onClick={testMediaFetch}
              className="flex items-center justify-center px-6 py-4 bg-purple-500 text-white rounded-xl hover:bg-purple-600"
            >
              <Upload className="h-5 w-5 mr-2" />
              Test Media Fetch
            </button>
          </div>

          {uploading && (
            <div className="mb-6 p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded-lg flex items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-yellow-600 mr-2"></div>
              Testing upload system...
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              {error}
            </div>
          )}

          {result && (
            <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              {result.type === 'photo' && 'Photo upload successful!'}
              {result.type === 'video' && 'Video upload successful!'}
              {result.type === 'media' && 'Media fetch successful!'}
            </div>
          )}

          {result && (
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Test Result:</h3>
              <pre className="text-sm text-gray-700 overflow-auto max-h-96">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}

          <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-xl">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Test Instructions:</h3>
            <ol className="text-sm text-blue-700 space-y-2">
              <li>1. Make sure your MongoDB is running</li>
              <li>2. Configure Cloudinary credentials in .env.local</li>
              <li>3. Click &ldquo;Test Photo Upload&rdquo; to test photo upload API</li>
              <li>4. Click &ldquo;Test Video Upload&rdquo; to test video upload API</li>
              <li>5. Click &ldquo;Test Media Fetch&rdquo; to test media retrieval</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
