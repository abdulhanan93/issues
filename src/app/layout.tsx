import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Local Problem Solver",
  description: "Report and track local issues easily",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 min-h-screen flex flex-col">
        <header className="bg-blue-700 text-white p-4 shadow-md">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">🌆 Local Problem Solver</h1>
            <div className="flex space-x-4">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/report" className="hover:underline">Report</Link>
              <Link href="/myreports" className="hover:underline">My Reports</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </div>
          </nav>
        </header>

        <main className="grow container mx-auto p-6">{children}</main>

        <footer className="bg-blue-700 text-white text-center py-3 mt-6">
          © {new Date().getFullYear()} Local Problem Solver
        </footer>
      </body>
    </html>
  );
}
