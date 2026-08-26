import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
const issueToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const userPayload = (user) => ({ _id: user._id, name: user.name, email: user.email, role: user.role });

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (await User.findOne({ email })) return res.status(409).json({ message: 'An account with this email already exists.' });
  const user = await User.create({ name, email, password });
  res.status(201).json({ user: userPayload(user), token: issueToken(user) });
});
router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) return res.status(401).json({ message: 'Invalid email or password.' });
  res.json({ user: userPayload(user), token: issueToken(user) });
});
router.get('/me', protect, (req, res) => res.json(userPayload(req.user)));
export default router;
