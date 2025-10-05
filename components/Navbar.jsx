"use client";

import { useEffect, useState } from "react";
import Image from "@node_modules/next/image";
import Link from "next/link";
import SideDrawer from "./SideDrawer";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    //////////////////////////////////////////// TODO
    console.log("search:", query);
  };

  return (
    <>
      <nav
        className={`
          sticky top-5 z-50 mx-auto w-[95%]
          flex items-center rounded-2xl p-4 gap-4
          transition-all duration-500
          ${
            scrolled
              ? "bg-teal-500/20 backdrop-blur-2xl shadow-xl"
              : "bg-teal-500/50 backdrop-blur-md shadow-lg"
          }`}
      >
        {/* Logo & Brand Name */}
        <Link href="/" className="flex items-center gap-4">
          <Image
            src="/logo.jpg"
            alt="logo"
            width={48}
            height={48}
            className="rounded-full object-contain"
          />
          <span className="text-base font-bold text-teal-950">
            توسعه مواد پیشرفته سیمرغ
          </span>
        </Link>

        {/* Left Side */}
        <div className="ms-auto flex flex-row-reverse items-center gap-2 text-teal-950">
          {/* Menu Bar Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="nav-link !p-2 rounded-full cursor-pointer"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 6h18M3 12h18M3 18h18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* Phone Number */}
          <a
            href="tel:+989121234567"
            className="nav-link flex items-center gap-2"
          >
            <span className="font-medium hidden sm:inline">0912-123-4567</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M22 16.92v2a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.1 3.9 2 2 0 0 1 4.11 2h2a20 20 0 0 0 .57 2.61 2 2 0 0 1-.45 2.11L7 9a16 16 0 0 0 6 6l.56-1.23a2 2 0 0 1 2.11-.45c.84.26 1.71.45 2.61.57A2 2 0 0 1 22 16.92Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          {/* Search Icon & Search Bar */}
          <form
            onSubmit={onSubmit}
            className={`
              flex items-center overflow-hidden rounded-full bg-white/90
              shadow-sm transition-all duration-300
              hover:bg-teal-50/90 hover:shadow-md hover:shadow-teal-900/40
              ${searchOpen ? "w-80 ps-3 pe-2" : "w-10 ps-0 pe-0"}`}
          >
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center text-teal-800 cursor-pointer"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <input
              type="search"
              dir="rtl"
              placeholder="جستجوی مطالب..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={`
                ${searchOpen ? "w-full px-2" : "w-0 px-0"}
                h-10 bg-transparent text-sm text-teal-950 placeholder:text-teal-700/60
                outline-none transition-all duration-400`}
            />

            {searchOpen && (
              <button
                type="submit"
                className="hidden md:block rounded-full
                bg-teal-600 px-3 py-1 text-white hover:bg-teal-700 cursor-pointer
                transition-all duration-300"
              >
                جستجو
              </button>
            )}
          </form>
        </div>
      </nav>
      <SideDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Navbar;
