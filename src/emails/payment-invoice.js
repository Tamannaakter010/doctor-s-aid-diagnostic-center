export default function paymentInvoiceEmail(data = {}) {
  return {
    subject: 'Payment invoice',
    html: `<div style="font-family:sans-serif"><h2>Payment invoice</h2><p>Hello ${data.name || ''},</p></div>`,
  };
}
