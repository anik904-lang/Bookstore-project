// server/models/Order.js
// An order is created at checkout. It links a user to the books they
// bought, freezes the price at the moment of purchase, and tracks the
// order's status as it moves through the system.
// Concept: docs/concepts.md → "Orders and linking models"

import mongoose from 'mongoose';

// One line in an order: a book + how many + what it cost at purchase.
// We store the price separately from the Book document because book
// prices can change later, and the order total should not change with them.
const orderItemSchema = new mongoose.Schema({
  book:     { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  quantity: { type: Number, required: true, min: 1 },
  price:    { type: Number, required: true, min: 0 },
}, { _id: false });

const orderSchema = new mongoose.Schema({
  // Who placed the order. The ObjectId + ref combo is Mongoose's way
  // of linking one document to another (similar to a foreign key in SQL).
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // Array of items (subdocuments using the schema above).
  items: [orderItemSchema],

  // Pre-computed total so we don't recalculate it on every fetch.
  total: { type: Number, required: true, min: 0 },

  // Order lifecycle. The enum constrains the value to one of these four.
  status: {
    type: String,
    enum: ['pending', 'paid', 'shipped', 'delivered'],
    default: 'pending',
  },
}, {
  timestamps: true,
});

const Order = mongoose.model('Order', orderSchema);
export default Order;