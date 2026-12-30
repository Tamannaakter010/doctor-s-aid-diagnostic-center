// scripts/seed.js
// run: npm run seed
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../src/models/User.js';
import Category from '../src/models/Category.js';
import Test from '../src/models/Test.js';

await mongoose.connect(process.env.MONGODB_URI);

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (!email || !password || password.length < 8) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (min 8) in .env');

await User.updateOne(
  { email },
  { $setOnInsert: { name: 'Admin', email, role: 'admin', password: await bcrypt.hash(password, 10) } },
  { upsert: true }
);

const cats = ['Blood', 'Urine', 'Hormone', 'Imaging'];
const catDocs = {};
for (const name of cats) {
  catDocs[name] = await Category.findOneAndUpdate({ name }, { name, slug: name.toLowerCase() }, { upsert: true, new: true });
}

const tests = [
  { name: 'CBC', slug: 'cbc', price: 500, category: catDocs.Blood._id, isPopular: true },
  { name: 'Lipid Profile', slug: 'lipid-profile', price: 1200, category: catDocs.Blood._id, fasting: true, isPopular: true },
  { name: 'Urine R/E', slug: 'urine-re', price: 250, category: catDocs.Urine._id },
  { name: 'TSH', slug: 'tsh', price: 800, category: catDocs.Hormone._id },
];
for (const t of tests) await Test.updateOne({ slug: t.slug }, { $setOnInsert: t }, { upsert: true });

console.log('Seeded.');
await mongoose.disconnect();