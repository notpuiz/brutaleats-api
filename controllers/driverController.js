// TODO: write the controller functions. See Part 8, endpoints 21-25.
import { driver } from '../models/Driver.js';
export async function driverController(req, res, next) {
  try {
    const driverC = await driver.create(req.body);
    res.status(201).json({
      message: 'Delivery Success',
      data: driverC,
    });
  } catch (error) {
    next(error);
  }
}