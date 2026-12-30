export default function welcomeEmail(data = {}) {
  return {
    subject: 'Welcome to Diagnostic Centre',
    html: `<div style="font-family:sans-serif"><h2>Welcome to Diagnostic Centre</h2><p>Hello ${data.name || ''},</p></div>`,
  };
}
