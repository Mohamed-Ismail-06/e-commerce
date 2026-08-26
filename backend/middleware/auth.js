import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.startsWith('Bearer ') && req.headers.authorization.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Please sign in to continue.' });
  try { req.user = await User.findById(jwt.verify(token, process.env.JWT_SECRET).id); if (!req.user) throw new Error(); next(); }
  catch { res.status(401).json({ message: 'Your session has expired. Please sign in again.' }); }
};
export const adminOnly = (req, res, next) => req.user?.role === 'admin' ? next() : res.status(403).json({ message: 'Admin access required.' });
