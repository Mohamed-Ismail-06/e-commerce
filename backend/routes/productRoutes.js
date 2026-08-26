import express from 'express';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = express.Router();

router.get('/', async (req, res) => {
  const { search, category } = req.query;
  const filter = { ...(search && { name: { $regex: search, $options: 'i' } }), ...(category && category !== 'All' && { category }) };
  res.json(await Product.find(filter).sort({ createdAt: -1 }));
});
router.get('/categories', async (_req, res) => res.json(await Product.distinct('category')));
router.post('/', protect, adminOnly, async (req, res) => res.status(201).json(await Product.create(req.body)));
router.put('/:id', protect, adminOnly, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) return res.status(404).json({ message: 'Product not found.' }); res.json(product);
});
router.delete('/:id', protect, adminOnly, async (req, res) => { const product = await Product.findByIdAndDelete(req.params.id); if (!product) return res.status(404).json({ message: 'Product not found.' }); res.status(204).end(); });
export default router;
