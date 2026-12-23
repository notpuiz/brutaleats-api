// TODO: write the schema and model for MenuItem.
import mongoose from 'mongoose';
const menuSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, 'Name is required'],
    },

    description: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
      min: [0.5, 'Price must be at least $0.5'],
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Restaurant',
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);
export const menuItem = mongoose.model('menuItem', menuSchema);
