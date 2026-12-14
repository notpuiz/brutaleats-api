// TODO: write the schema and model for Review.
import mongoose from 'mongoose';
const reviewSchema = new mongoose.Schema({
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true,
  },
  customerName: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    enum: [1, 2, 3, 4, 5],
  },
  comment: {
    type: String,
    maxlength: 500,
  },
  timestamps: true,
});
export const Reviews = mongoose.model('Review', reviewSchema);
