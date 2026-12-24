// TODO: write the schema and model for Review.
import mongoose from 'mongoose';
const reviewSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true,
    },
    customerName: {
      type: String,
      required: [true, 'Name is required'],
    },
    rating: {
      type: Number,
      required: [true, 'Rating must be from 1 to 5'],
      enum: [1, 2, 3, 4, 5],
    },
    comment: {
      type: String,
      maxlength: 500,
    },
  },
  { timestamps: true },
);
export const Review = mongoose.model('Review', reviewSchema);
