// TODO: write the schema and model for Order (and the embedded OrderItem).
import mongoose from 'mongoose';
const orderSchema = new mongoose({
  customername: {
    type: String,
    required: true,
  },
  customerphone: {
    type: String,
    required: true,
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true,
  },
  driver :{
    type : mongoose.Schema.Types.ObjectId,
    ref : 'Driver',

  },
  Orderitems: [{

  
    
  }],

});
export const order = mongoose.model ('Order', orderSchema)