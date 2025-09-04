const express = require('express');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Create order from user's cart
router.post('/', protect, async (req, res) => {
  const { shippingAddress } = req.body;
  const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
  if (!cart || cart.items.length === 0) return res.status(400).json({ msg: 'Cart empty' });

  const items = cart.items.map(i => ({ product: i.product._id, qty: i.qty, price: i.product.price }));
  const totalPrice = items.reduce((sum, it) => sum + it.qty * it.price, 0);

  const order = await Order.create({ user: req.user.id, items, shippingAddress, totalPrice });

  // clear cart
  cart.items = [];
  await cart.save();

  res.status(201).json(order);
});

// Get user's orders
router.get('/', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
});

// Get order by id
router.get('/:id', protect, async (req, res) => {
  const order = await Order.findById(req.params.id).populate('items.product');
  if (!order) return res.status(404).json({ msg: 'Not found' });
  if (order.user.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });
  res.json(order);
});

// Update status (admin use)
router.put('/:id/status', protect, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ msg: 'Not found' });
  order.status = req.body.status || order.status;
  await order.save();
  res.json(order);
});

module.exports = router;
