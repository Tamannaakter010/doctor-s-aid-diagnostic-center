export default function reportReadyEmail(data = {}) {
  return {
    subject: 'Your report is ready',
    html: `<div style="font-family:sans-serif"><h2>Your report is ready</h2><p>Hello ${data.name || ''},</p></div>`,
  };
}
