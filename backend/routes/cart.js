const express = require('express');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET cart
router.get('/', protect, async (req, res) => {
  let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
  if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });
  res.json(cart);
});

// POST add/update item: { productId, qty }
router.post('/', protect, async (req, res) => {
  const { productId, qty = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ msg: 'Product not found' });

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });

  const idx = cart.items.findIndex(i => i.product.toString() === productId);
  if (idx > -1) cart.items[idx].qty = qty;
  else cart.items.push({ product: productId, qty });

  await cart.save();
  cart = await cart.populate('items.product');
  res.json(cart);
});

// DELETE item
router.delete('/:productId', protect, async (req, res) => {
  const { productId } = req.params;
  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) return res.status(400).json({ msg: 'Cart empty' });
  cart.items = cart.items.filter(i => i.product.toString() !== productId);
  await cart.save();
  cart = await cart.populate('items.product');
  res.json(cart);
});

module.exports = router;
