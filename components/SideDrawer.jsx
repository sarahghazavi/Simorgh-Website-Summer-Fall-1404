"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/blogs", label: "مقالات و پژوهش‌ها" },
  { href: "/devices", label: "دستگاه‌ها و تجهیزات" },
  // { href: "/terms", label: "قوانین و شرایط" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
  // { href: "/privacy", label: "حریم خصوصی" },
];

export default function SideDrawer({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay Layer */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
        />
      )}

      {/* Drawer Bar */}
      <div
        className={`fixed top-0 right-0 z-[60] h-full w-64
          bg-white/95 backdrop-blur-xl shadow-xl
          transform transition-transform duration-500 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 grid h-9 w-9 place-items-center
                    rounded-full text-red-600
                    hover:bg-red-100/80 hover:shadow-md hover:shadow-red-700/40
                    transition-all duration-300
                    cursor-pointer"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Menu Links */}
        <nav className="mt-16">
          <div className="drawer-group">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className="drawer-link"
                data-active={pathname === href}
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
