const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

const supportSchema = new mongoose.Schema({ name: String, email: String, message: String }, { timestamps: true });
const Support = mongoose.model('Support', supportSchema);

router.post('/', async (req, res) => {
  const { name, email, message } = req.body;
  const s = await Support.create({ name, email, message });
  res.status(201).json(s);
});

module.exports = router;
