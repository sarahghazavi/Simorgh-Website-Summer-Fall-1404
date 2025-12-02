"use client";

import Image from "next/image";
import Link from "next/link";
import SideDrawer from "./SideDrawer";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  SUPPORTED_LANGS,
  getLangFromPath,
  stripLang,
  buildUrl,
} from "@/lib/i18n";
import { fetchUiStrings } from "@/lib/uiClient";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = usePathname() || "/";
  const currentLang = getLangFromPath(pathname);
  const isRTL = currentLang === "fa";

  const rightSideClasses = isRTL
    ? "ms-auto flex flex-row-reverse items-center gap-2 text-navbar-text"
    : "ms-auto flex items-center gap-2 text-navbar-text";

  const [uiNavbar, setUiNavbar] = useState({});

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const map = await fetchUiStrings(currentLang, "navbar");
      if (!cancelled) setUiNavbar(map);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [currentLang]);

  return (
    <>
      <SideDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <nav
        className="sticky top-3 sm:top-5 z-50 mx-auto w-[95%] flex items-center
        rounded-full p-4 gap-4 glass-surface bg-navbar-bg/80 backdrop-blur-lg"
        role="navigation"
        dir={isRTL ? "rtl" : "ltr"}
        lang={currentLang}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit]
          ring-3 ring-inset ring-white/70
          [mask-image:linear-gradient(to_bottom,rgba(0,0,0,6),rgba(0,0,0,25)40%,transparent)]"
        />

        {/* Menu Button */}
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

        {/* Logo & Brand */}
        <Link href={buildUrl(currentLang, "/")} className="flex items-center gap-4">
          <Image
            src="/images/logo.png"
            alt="Simurgh logo"
            width={48}
            height={48}
            className="object-contain"
          />
          <span className="text-base font-bold text-navbar-heading leading-tight">
            {uiNavbar.brand}
          </span>
        </Link>

        {/* Right Side */}
        <div className={rightSideClasses}>
          {/* Phone */}
          <a
            href={`tel:${uiNavbar.phone}`}
            className="navbar-icon p-2 rounded-full flex items-center justify-center sm:gap-2"
          >
            <span className="hidden sm:inline font-medium" dir="ltr">
              {uiNavbar.phone}
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
          <div
            className="
              flex items-center rounded-full overflow-hidden
              border border-white/25 bg-white/10 text-xs sm:text-sm"
          >
            {SUPPORTED_LANGS.map((langCode) => {
              const label = langCode.toUpperCase();
              const href = buildUrl(langCode, stripLang(pathname));
              const active = currentLang === langCode;

              return (
                <Link
                  key={langCode}
                  href={href}
                  className={`px-3 py-1 cursor-pointer transition-all duration-300 ${active
                    ? "bg-white/60 text-navbar-text-dark font-semibold"
                    : "text-navbar-text/80 hover:bg-white/20"
                    }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
