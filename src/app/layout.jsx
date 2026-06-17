// src/app/layout.jsx
import './globals.css';
import Navbar from './components/Navbar';

export const metadata = {
  title: 'Product Management System',
  description: 'Next.js + MySQL + Zod + Middleware CRUD Project',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}