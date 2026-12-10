// server/middleware/errorHandler.js
// The final stop for any error in the app. Express runs this last —
// after all routes — whenever a controller hands off an error (which
// asyncHandler does for us). Here we decide what status code and
// message the client sees.
// Concept: docs/concepts.md → "Error handling pipeline"

const errorHandler = (err, req, res, next) => {
  // If the controller already set a specific status (like 404), keep it.
  // Otherwise default to 500 = "something went wrong on our side".
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Translate common Mongoose errors into friendlier HTTP codes.
  if (err.name === 'ValidationError') {
    // The request body didn't match the schema (missing field, wrong type).
    statusCode = 400;
  }
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    // Someone asked for an id that isn't a real Mongo id, e.g. /books/abc.
    statusCode = 404;
    err.message = 'Resource not found';
  }

  res.status(statusCode).json({
    success: false,
    message: err.message,
    // Show the error stack only while developing; hide it in production.
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};

export default errorHandler;