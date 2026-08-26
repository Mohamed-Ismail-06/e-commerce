import express from 'express';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = express.Router();

router.post('/', protect, async (req, res) => {
  const { items, shippingAddress } = req.body;
  if (!items?.length) return res.status(400).json({ message: 'Your cart is empty.' });
  const ids = items.map(i => i.product);
  const products = await Product.find({ _id: { $in: ids } });
  const lineItems = items.map(item => { const product = products.find(p => String(p._id) === item.product); if (!product || product.stock < item.quantity) throw new Error(`Unavailable item in your cart.`); return { product: product._id, name: product.name, price: product.price, image: product.image, quantity: item.quantity }; });
  const order = await Order.create({ user: req.user._id, items: lineItems, shippingAddress, totalAmount: lineItems.reduce((sum, i) => sum + i.price * i.quantity, 0) });
  await Promise.all(lineItems.map(i => Product.findByIdAndUpdate(i.product, { $inc: { stock: -i.quantity } })));
  res.status(201).json(order);
});
router.get('/my', protect, async (req, res) => res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 })));
router.get('/', protect, adminOnly, async (_req, res) => res.json(await Order.find().populate('user', 'name email').sort({ createdAt: -1 })));
router.patch('/:id/status', protect, adminOnly, async (req, res) => res.json(await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })));
export default router;
