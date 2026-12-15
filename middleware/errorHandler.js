// TODO: write one error handler for the whole API.
// See Part 3 (Response format).export function errorHandler(err, req, res, next) {
if (err.name === 'ValidationError') {
  const message = Object.values(err.errors)
    .map((e) => e.message)
    .join(', ');
  return res.status(400).json({ success: false, error: message });
}

res.status(err.status || 500).json({
  success: false,
  error: err.message || 'Server error',
});
