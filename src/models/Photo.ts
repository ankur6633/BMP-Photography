import mongoose, { Document, Schema } from 'mongoose';

export interface IPhoto extends Document {
  title: string;
  description?: string;
  url: string;
  cloudinaryId?: string;
  category: 'portraits' | 'weddings' | 'events' | 'commercial' | 'other';
  tags?: string[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PhotoSchema = new Schema<IPhoto>({
  title: {
    type: String,
    required: [true, 'Photo title is required'],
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
    required: [true, 'Photo URL is required'],
  },
  cloudinaryId: {
    type: String,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['portraits', 'weddings', 'events', 'commercial', 'other'],
    default: 'other',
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
PhotoSchema.index({ category: 1, featured: 1 });
PhotoSchema.index({ createdAt: -1 });

export default mongoose.models.Photo || mongoose.model<IPhoto>('Photo', PhotoSchema);
