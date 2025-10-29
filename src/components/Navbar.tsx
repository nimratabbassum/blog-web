"use client";
import Link from "next/link";

export const Navbar = () => (
  <nav className="bg-white shadow-md py-4">
    <div className="container mx-auto flex justify-between items-center px-6">
      <h1 className="text-xl font-bold">📰 My Blog</h1>
      <ul className="flex space-x-6">
        {["Home", "Blog", "About", "Contact"].map((item) => (
          <li key={item}>
            <Link
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="hover:text-blue-600"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </nav>
);
