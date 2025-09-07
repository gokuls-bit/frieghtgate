import { Inter } from 'next/font/google';
import './globals.css'; // Assuming you have a globals.css for Tailwind

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Logistics Insurance Dashboard',
  description: 'Manage and quote cargo insurance with ease.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}