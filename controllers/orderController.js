// TODO: write the controller functions. See Part 6, endpoints 11-15.
import { order } from '../models/Order.js';
export async function orderController(req, res, next) {
  try {
    const orderC = await order.create(req.body);
    res.status(201).json({
      message: 'Order Completed!',
      data: orderC,
    });
  } catch (error) {
    next(error);
  }
}
