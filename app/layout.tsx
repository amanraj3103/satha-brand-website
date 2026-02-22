import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "SATHA – Everything is Connected",
  description: "SATHA is a clothing and lifestyle brand focused on connection, heritage, empowerment, and sustainable artistry.",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/realms", label: "Realms" },
  { href: "/values", label: "Values" },
  { href: "/products", label: "Products" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-body bg-beige text-navy">
        <nav className="sticky top-0 z-50 bg-beige/90 backdrop-blur border-b border-navy/10 shadow-sm">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2">
              {/* Placeholder logo: Infinity symbol + SATHA */}
              <span className="text-2xl font-heading">∞</span>
              <span className="font-heading text-lg tracking-wide">SATHA</span>
            </Link>
            <ul className="hidden md:flex gap-6 font-heading text-base">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Mobile menu placeholder (expandable in future) */}
            <div className="md:hidden">
              <ul className="flex gap-4 font-heading text-base">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-accent transition-colors">
                      {link.label.substring(0, 2)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
