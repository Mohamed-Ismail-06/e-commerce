import 'dotenv/config';
import { connectDB } from './config/db.js';
import Product from './models/Product.js';
import User from './models/User.js';

await connectDB();
await Product.deleteMany();
await Product.insertMany([
  { name: 'Orbit Headphones', description: 'Immersive wireless audio with 40-hour battery.', price: 129, category: 'Audio', stock: 18, rating: 4.8, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80' },
  { name: 'Aura Watch', description: 'A refined everyday watch with wellness tracking.', price: 189, category: 'Wearables', stock: 12, rating: 4.7, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80' },
  { name: 'Cove Chair', description: 'Soft boucle texture and a sculptural silhouette.', price: 349, category: 'Home', stock: 7, rating: 4.9, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80' },
  { name: 'Studio Lamp', description: 'Warm, adjustable light for focused evenings.', price: 84, category: 'Home', stock: 22, rating: 4.6, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80' },
  { name: 'Field Camera', description: 'Pocket-sized instant camera for real moments.', price: 139, category: 'Tech', stock: 15, rating: 4.5, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80' },
  { name: 'Canvas Carryall', description: 'Durable everyday tote with a considered form.', price: 64, category: 'Accessories', stock: 28, rating: 4.8, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80' }
]);
const adminEmail = 'admin@marketly.com';
if (!(await User.findOne({ email: adminEmail }))) await User.create({ name: 'Store Admin', email: adminEmail, password: 'admin123', role: 'admin' });
console.log('Seed complete. Admin: admin@marketly.com / admin123');
process.exit();
