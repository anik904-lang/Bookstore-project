// server/utils/asyncHandler.js
// A safety net for our controllers. If anything inside a controller
// fails, this helper catches the error and forwards it to the
// errorHandler in middleware/errorHandler.js — so we don't have to
// write try/catch inside every single controller.
// Concept: docs/concepts.md → "Error handling pipeline"

const asyncHandler = (fn) => async (req, res, next) => {
  try {
    // Run the controller normally.
    await fn(req, res, next);
  } catch (err) {
    // Something blew up. Hand the error to Express; it will run our
    // error middleware next.
    next(err);
  }
};

export default asyncHandler;