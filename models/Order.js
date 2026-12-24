// TODO: write the schema and model for Order (and the embedded OrderItem).
import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, 'Name is required'],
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
    items: {
      required: [true, 'Orders needs atleast One items'],
      menuItem: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'MenuItem',
        required: true,
      },
      name: {
        type: String,
        required: true,
      },
      price: {
        type: Number,
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
        min: 1,
      },
    },
    total: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'preparing', 'delivered', 'cancelled'],
      default: 'pending',
    },
  },
  { timestamps: true },
);
export const order = mongoose.model('order', orderSchema);
