// TODO: write the schema and model for Restaurant.
import mongoose from 'mongoose';
const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      minlength: 2,
      required: [true, 'Name is required'],
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      enum: ['khmer', 'chinese', 'fast-food', 'drinks', 'other'],
    },
    phone: {
      type: String,
      required: false,
      trim: true,
    },
    rating: {
      type: Number,
      required: false,
      trim: true,
    },
    isOpen: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);
export const Restaurant = mongoose.model('Restaurant', restaurantSchema);
