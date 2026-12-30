export default function campConfirmationEmail(data = {}) {
  return {
    subject: 'Camp registration confirmed',
    html: `<div style="font-family:sans-serif"><h2>Camp registration confirmed</h2><p>Hello ${data.name || ''},</p></div>`,
  };
}
