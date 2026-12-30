export default function bookingConfirmationEmail(data = {}) {
  return {
    subject: 'Booking confirmed',
    html: `<div style="font-family:sans-serif"><h2>Booking confirmed</h2><p>Hello ${data.name || ''},</p></div>`,
  };
}
