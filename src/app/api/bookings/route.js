import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import Booking from '@/models/Booking';
import Test from '@/models/Test';
import Package from '@/models/Package';

const fail = (error, status) => NextResponse.json({ error }, { status });

export async function POST(request) {
  try {
    const session = await getSession();
    const userId = session?.id || session?.userId || session?._id || session?.sub;
    if (!userId) return fail('Please log in', 401);

    const { testIds } = await request.json();
    if (!Array.isArray(testIds) || !testIds.length || !testIds.every((id) => /^[a-f\d]{24}$/i.test(id))) {
      return fail('Cart items have no valid ID. Clear the cart and add again.', 400);
    }

    await dbConnect();
    const ids = [...new Set(testIds)];
    const tests = await Test.find({ _id: { $in: ids } }).lean();
    const packages = await Package.find({ _id: { $in: ids } }).lean();

    const price = (x) => Number(x.discountPrice ?? x.price);
    const items = [
      ...tests.map((t) => ({ test: t._id, name: t.name, price: price(t) })),
      ...packages.map((p) => ({ package: p._id, name: p.name || p.title, price: price(p) })),
    ];

    const found = [...tests, ...packages].map((x) => String(x._id));
    const missing = ids.filter((id) => !found.includes(id));
    if (missing.length) return fail(`Not found in database: ${missing.join(', ')}. Remove it and add again.`, 400);
    if (items.some((i) => !Number.isFinite(i.price))) return fail('Price is missing', 400);

    const total = items.reduce((sum, i) => sum + i.price, 0);
    const booking = await Booking.create({ user: userId, items, subtotal: total, total });
    return NextResponse.json({ id: String(booking._id) }, { status: 201 });
  } catch (error) {
    console.error(error);
    return fail('Booking failed. Check the terminal.', 500);
  }
}