"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Products", path: "/products" },
  { name: "Users", path: "/users" },
  { name: "Cart", path: "/cart" },
];

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex gap-6 items-center">
      {navItems.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          className="hover:text-blue-400 transition"
        >
          {item.name}
        </Link>
      ))}

      <div className="ml-auto flex items-center gap-4">
        {session?.user ? (
          <>
            <span className="text-green-400">👤 {session.user.name}</span>
            <button
              onClick={() => signOut()}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded transition"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}