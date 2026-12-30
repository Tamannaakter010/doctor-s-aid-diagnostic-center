// path: src/app/admin/payments/page.jsx
import { redirect } from 'next/navigation';
import { connectDB, getSession } from '@/lib/deps';
import Payment from '@/models/Payment';

export const dynamic = 'force-dynamic';

export default async function AdminPayments() {
  const user = await getSession();
  if (user?.role !== 'admin') redirect('/login');
  await connectDB();
  const payments = await Payment.find().sort({ createdAt: -1 }).limit(100).lean();

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-4 text-2xl font-semibold text-red-600">Payments</h1>
      {payments.length === 0 ? <p>Ekhono kono payment nei.</p> : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-red-600 text-white">
              <tr>{['Date', 'Transaction', 'Amount (BDT)', 'Status'].map((h) => <th key={h} className="p-2">{h}</th>)}</tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.tranId} className="border-b">
                  <td className="p-2">{p.createdAt.toLocaleDateString('en-GB', { timeZone: 'Asia/Dhaka' })}</td>
                  <td className="p-2">{p.tranId}</td>
                  <td className="p-2">{p.amount}</td>
                  <td className="p-2">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}