// TODO: write the schema and model for Driver.
import mongoose from 'mongoose';
const driverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    vehicle: {
      type: String,
      required: true,
      enum: ['motorbike', 'tuktuk', 'car'],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);
export const driver = mongoose.model('driver', driverSchema);
