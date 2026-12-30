import './globals.css';
import Providers from '@/context/Providers';

export const metadata = { title: 'Diagnostic Centre', description: 'Book diagnostic tests online' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
