export default function resetPasswordEmail(data = {}) {
  return {
    subject: 'Reset your password',
    html: `<div style="font-family:sans-serif"><h2>Reset your password</h2><p>Hello ${data.name || ''},</p></div>`,
  };
}
