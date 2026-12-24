// TODO: write the controller functions. See Part 7, endpoints 16-20.
import { Review } from '../models/Review.js';
export async function reviewController(req, res, next) {
  try {
    const reviewC = await Review.create(req.body);
    res.status(201).json({
      message: 'Review Success',
      data: reviewC,
    });
  } catch (error) {
    next(error);
  }
}
