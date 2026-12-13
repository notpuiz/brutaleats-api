// TODO: write the schema and model for MenuItem.
import mongoose from 'mongoose';
const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
    minlength: 0.5,
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  timestamps: true,
});
export const menuItem = mongoose.model('Menu', menuSchema);
