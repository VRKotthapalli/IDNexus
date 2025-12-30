import type { Metadata } from 'next';
import '../styles/globals.css';
import ConditionalNavbar from '../components/conditional-navbar';

export const metadata: Metadata = {
  title: 'IDNexus - Identity Management Platform',
  description: 'Secure and user-friendly identity management solution',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ConditionalNavbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}

