import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html>
      <body className="min-h-screen flex flex-col">

        {/* Navbar */}
        <nav className="bg-blue-600 text-white px-6 py-4 flex gap-6 shadow">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/products" className="hover:underline">Products</Link>
          <Link href="/dashboard" className="hover:underline">Dashboard</Link>
        </nav>

        {/* Page Content */}
        <main className="flex-1 container mx-auto p-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center p-4">
          © 2026 Product Store
        </footer>
      </body>
    </html>
  );
}