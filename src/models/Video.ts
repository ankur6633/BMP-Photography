import mongoose, { Document, Schema } from 'mongoose';

export interface IVideo extends Document {
  title: string;
  description?: string;
  url: string;
  cloudinaryId?: string;
  thumbnailUrl?: string;
  category: 'portraits' | 'weddings' | 'events' | 'commercial' | 'other';
  duration?: number; // in seconds
  tags?: string[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const VideoSchema = new Schema<IVideo>({
  title: {
    type: String,
    required: [true, 'Video title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters'],
  },
  url: {
    type: String,
    required: [true, 'Video URL is required'],
  },
  cloudinaryId: {
    type: String,
  },
  thumbnailUrl: {
    type: String,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['portraits', 'weddings', 'events', 'commercial', 'other'],
    default: 'other',
  },
  duration: {
    type: Number,
    min: [0, 'Duration cannot be negative'],
  },
  tags: [{
    type: String,
    trim: true,
  }],
  featured: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

// Index for better query performance
VideoSchema.index({ category: 1, featured: 1 });
VideoSchema.index({ createdAt: -1 });

export default mongoose.models.Video || mongoose.model<IVideo>('Video', VideoSchema);
