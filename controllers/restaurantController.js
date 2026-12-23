// TODO: write the controller functions. See Part 4, endpoint
import { Restaurant } from '../models/Restaurant.js';

export async function createRestaurant(req, res, next) {
  try {
    const restaurantC = await Restaurant.create(req.body);
    res.status(201).json({
      success: true,
      data: restaurantC,
    });
  } catch (error) {
    next(error);
  }
}
