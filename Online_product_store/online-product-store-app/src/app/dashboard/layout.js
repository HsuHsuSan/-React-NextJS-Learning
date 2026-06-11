import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-5">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>

        <nav className="flex flex-col gap-3">
          <Link href="/dashboard" className="hover:text-blue-400">
            Home
          </Link>
          <Link href="/dashboard/users" className="hover:text-blue-400">
            Users
          </Link>
          <Link href="/dashboard/orders" className="hover:text-blue-400">
            Orders
          </Link>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6 bg-gray-100">
        {children}
      </main>
    </div>
  );
}