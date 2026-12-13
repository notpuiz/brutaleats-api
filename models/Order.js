// TODO: write the schema and model for Order (and the embedded OrderItem).
import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
  },
  customerPhone: {
    type: String,
    required: true,
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true,
  },
  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Driver',
  },
  OrderItems: [
    {
      food: { type: String },
      drink: { type: String },
      snack: { type: String },
      required: true,
    },
  ],
  total: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'preparing', 'delivered', 'cancelled'],
    default: 'pending',
  },
  timestamps: true,
});
export const order = mongoose.model('Order', orderSchema);
