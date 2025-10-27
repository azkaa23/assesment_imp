import "./globals.css";
import LogoutButton from "@/components/LogoutButton";

export const metadata = {
  title: "IMP Assessment",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="corporate">
      <body className="bg-base-200 min-h-screen">
        {/* Navbar */}
        <div className="navbar bg-base-100 shadow-md">
          <div className="container mx-auto flex justify-between items-center px-4">
            <a href="/" className="text-xl font-bold text-primary">IMPR</a>
            <div className="flex items-center gap-2">
              <a href="/signup" className="btn btn-ghost btn-sm">Sign Up</a>
              <a href="/signin" className="btn btn-primary btn-sm">Sign In</a>
              <LogoutButton />
            </div>
          </div>
        </div>

        {/* Main content */}
        <main className="container mx-auto max-w-3xl mt-8 p-6 bg-base-100 shadow-md rounded-2xl">
          {children}
        </main>

        {/* Footer */}
        <footer className="text-center text-sm text-base-content/60 py-6">
          © {new Date().getFullYear()} IMP Assessment — Built with Next.js & Hono.js
        </footer>
      </body>
    </html>
  );
}
