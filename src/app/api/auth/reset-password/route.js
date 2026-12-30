import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request) {
  const { token, password } = await request.json();
  await connectDB();
  const hashed = crypto.createHash('sha256').update(token).digest('hex');
  const user = await User.findOne({ resetToken: hashed, resetTokenExpiry: { $gt: Date.now() } });
  if (!user) return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 });
  user.password = await bcrypt.hash(password, 10);
  user.resetToken = undefined;
  user.resetTokenExpiry = undefined;
  await user.save();
  return NextResponse.json({ ok: true });
}
