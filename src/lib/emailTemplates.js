// path: src/lib/emailTemplates.js
const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function paymentSuccessEmail({ name, amount, tranId }) {
  return {
    subject: 'Payment received',
    html: `<h2 style="color:#dc2626">Payment successful</h2>
<p>Dear ${esc(name)}, we received BDT ${esc(amount)}.</p>
<p>Transaction ID: ${esc(tranId)}</p>`,
  };
}