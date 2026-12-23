// TODO: write the controller functions. See Part 5, endpoints 6-10.
import { menuItem } from '../models/MenuItem.js';
export async function createMenuItem(req, res, next) {
  try {
    const menuItems = await menuItem.create(req.body);
    res.status(201).json({
      message: 'Create Menu Items',
      data: menuItems,
    });
  } catch (error) {
    next(error);
  }
}
