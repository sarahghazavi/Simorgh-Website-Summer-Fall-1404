"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/devices", label: "دستگاه‌ها و تجهیزات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

export default function SideDrawer({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay Layer */}
          <motion.div
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Drawer Container */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="fixed top-0 right-0 z-[80] h-full w-72
                       glass-surface overflow-hidden rounded-l-3xl
                       border-r-0"
          >
            {/* Drawer content */}
            <div className="relative z-10 flex h-full flex-col">
              {/* Header + Close Button */}
              <div className="flex items-center justify-between p-5 border-b border-white/30">
                <h3 className="text-lg font-bold text-heading">منو</h3>
                <button
                  onClick={onClose}
                  className="grid h-9 w-9 place-items-center rounded-full text-red-600
                             hover:bg-red-100/70 hover:shadow-md hover:shadow-red-700/40
                             transition-all duration-300 cursor-pointer"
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
              </div>

              {/* Links */}
              <nav className="flex-1 overflow-y-auto mt-4">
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

              {/* Footer Section */}
              <div className="p-6 border-t border-white/30 text-sm text-sidebar-text/80">
                <p>© 2025 توسعه مواد پیشرفته سیمرغ</p>
                <p className="mt-1 text-xs text-sidebar-text/60">
                  تمام حقوق محفوظ است.
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
