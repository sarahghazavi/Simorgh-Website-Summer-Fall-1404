"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import SideDrawer from "./SideDrawer";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const searchRef = useRef(null);

  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    //////////////////////////////////////////// TODO
    console.log("search:", query);
  };

  const brand = isEnglish ? "Simurgh Advanced Materials" : "توسعه مواد پیشرفته سیمرغ";
  const otherLangHref = isEnglish
    ? pathname.replace(/^\/en/, "") || "/"
    : `/en${pathname === "/" ? "" : pathname}`;
  
  const rightSideClasses = isEnglish ? "ms-auto flex items-center gap-2 text-navbar-text"
    : "ms-auto flex flex-row-reverse items-center gap-2 text-navbar-text";

  return (
    <>
      <SideDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <nav
        className="sticky top-3 sm:top-5 z-50 mx-auto w-[95%] flex items-center
        rounded-full p-4 gap-4 glass-surface bg-navbar-bg/80 backdrop-blur-lg"
        role="navigation"
        dir={isEnglish ? "ltr" : "rtl"}
        lang={isEnglish ? "en" : "fa"}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit]
          ring-3 ring-inset ring-white/70
          [mask-image:linear-gradient(to_bottom,rgba(0,0,0,6),rgba(0,0,0,25)40%,transparent)]"
        />

        {/* Menu Bar Button */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open main menu"
          className="navbar-icon p-2 rounded-full cursor-pointer "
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

        {/* Logo & Brand Name */}
        <Link href={isEnglish ? "/en" : "/"} className="flex items-center gap-4">
          <Image
            src="/images/logo.png"
            alt="Simurgh logo"
            width={48}
            height={48}
            className="object-contain"
          />
          <span className="text-base font-bold text-navbar-heading leading-tight">
            {brand}          
          </span>
        </Link>

        {/* Left Side */}
        <div className={rightSideClasses}>

          {/* Phone Number */}
          <a
            href="tel:021-88053068"
            className="navbar-icon p-2 rounded-full flex items-center justify-center sm:gap-2"
          >
            <span className="hidden sm:inline font-medium" dir="ltr">021-88053068</span>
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

          {/* Language Toggle */}
          <Link
            href={otherLangHref}
            className="navbar-icon px-3 py-1 rounded-full flex items-center gap-1
            border border-white/25 bg-white/10 text-xs sm:text-sm
            hover:bg-white/25 hover:border-white/60 hover:cursor-pointer"
          >
            <span
              className={
                isEnglish
                  ? "font-semibold text-white"
                  : "font-semibold text-navbar-text-dark"
              }
            >
              EN
            </span>
            <span className="opacity-60">/</span>
            <span
              className={
                !isEnglish
                  ? "font-semibold text-white"
                  : "font-semibold text-navbar-text-dark"
              }
            >
              FA
            </span>
          </Link>

          {/* Search Icon & Search Bar
          <form
            ref={searchRef}
            onSubmit={onSubmit}
            className={`
              flex items-center overflow-hidden rounded-full
              bg-navbar-search-btn-bg shadow-sm
              hover:bg-white/90 hover:shadow-sm hover:shadow-btn-shadow-hover/40
              transition-all duration-300              
              ${searchOpen ? "w-80 ps-3 pe-2" : "w-10 ps-0 pe-0"}`}
          >
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Open search bar"
              className="grid h-10 w-10 place-items-center
              text-btn-accent-bg cursor-pointer"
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
                h-10 outline-none
                bg-transparent text-sm text-navbar-search-text
                placeholder:text-navbar-search-text/40
                transition-all duration-300`}
            />

            {searchOpen && (
              <button
                type="submit"
                aria-label="Submit search"
                className="hidden md:block rounded-full px-3 py-1
                bg-navbar-search-submit/80 text-white 
                hover:bg-navbar-search-submit cursor-pointer
                transition-all duration-300"
              >
                جستجو
              </button>
            )}
          </form> */}
        </div>
      </nav>
    </>
  );
}
