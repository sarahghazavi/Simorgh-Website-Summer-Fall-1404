"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const SUPPORTED_LANGS = ["fa", "en", "tr"];

function detectLang(pathname) {
  if (!pathname) return "fa";
  const segments = pathname.split("/");
  const first = segments[1];
  if (SUPPORTED_LANGS.includes(first)) return first;
  return "fa";
}

function makePath(lang, basePath) {
  if (lang === "fa") return basePath || "/";
  if (!basePath || basePath === "/") return `/${lang}`;
  return `/${lang}${basePath}`;
}

const NAV_ITEMS = [
  {
    base: "/",
    labels: { fa: "خانه", en: "Home", tr: "Ana sayfa" },
  },
  {
    base: "/products",
    labels: { fa: "محصولات", en: "Products", tr: "Ürünler" },
  },
  {
    base: "/devices",
    labels: { fa: "دستگاه‌ها و تجهیزات", en: "Devices & Equipment", tr: "Cihazlar ve ekipmanlar" },
  },
  {
    base: "/about",
    labels: { fa: "درباره ما", en: "About us", tr: "Hakkımızda" },
  },
  {
    base: "/contact",
    labels: { fa: "تماس با ما", en: "Contact", tr: "İletişim" },
  },
];

export default function SideDrawer({ isOpen, onClose }) {
  const pathname = usePathname() || "/";
  const currentLang = detectLang(pathname);
  const isRTL = currentLang === "fa";

  const headerTitle =
    currentLang === "en" ? "Menu" : currentLang === "tr" ? "Menü" : "منو";

  const footerLine1 =
    currentLang === "en"
      ? "© 2025 Simurgh Advanced Materials"
      : currentLang === "tr"
        ? "© 2025 Simurgh İleri Malzemeler"
        : "© 2025 توسعه مواد پیشرفته سیمرغ";

  const footerLine2 =
    currentLang === "en"
      ? "All rights reserved."
      : currentLang === "tr"
        ? "Tüm hakları saklıdır."
        : "تمام حقوق محفوظ است.";

  const initialX = isRTL ? "100%" : "-100%";
  const exitX = initialX;
  const sidePositionClass = isRTL
    ? "right-0 rounded-l-3xl"
    : "left-0 rounded-r-3xl";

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
            initial={{ x: initialX }}
            animate={{ x: 0 }}
            exit={{ x: exitX }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className={`fixed top-0 z-[80] h-full w-72 glass-surface overflow-hidden border-r-0 ${sidePositionClass}`}
            dir={isRTL ? "rtl" : "ltr"}
            lang={currentLang}
          >
            {/* Drawer content */}
            <div className="relative z-10 flex h-full flex-col">
              {/* Header + Close Button */}
              <div className="flex items-center justify-between p-5 border-b border-white/30">
                <h3 className="text-lg font-bold text-heading">{headerTitle}</h3>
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
                  {NAV_ITEMS.map(({ base, labels }) => {
                    const href = makePath(currentLang, base);
                    const label = labels[currentLang] || labels.fa;
                    const isActive = pathname === href;
                    return (
                      <Link
                        key={href}
                        href={href}
                        onClick={onClose}
                        className="drawer-link"
                        data-active={isActive}
                      >
                        {label}
                      </Link>
                    );
                  })}
                </div>
              </nav>

              {/* Footer Section */}
              <div className="p-6 border-t border-white/30 text-sm text-sidebar-text/80">
                <p>{footerLine1}</p>
                <p className="mt-1 text-xs text-sidebar-text/60">{footerLine2}</p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
