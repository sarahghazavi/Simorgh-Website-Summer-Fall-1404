"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getLangFromPath, buildUrl, } from "@/lib/i18n";
import { fetchUiStrings } from "@/lib/uiClient";

const NAV_KEY_BY_BASE = {
  "/": "sideHome",
  "/products": "sideProducts",
  "/devices": "sideDevices",
  "/about": "sideAbout",
  "/contact": "sideContact",
};
const NAV_ITEMS = [
  { base: "/" },
  { base: "/products" },
  { base: "/devices" },
  { base: "/about" },
  { base: "/contact" },
];

export default function SideDrawer({ isOpen, onClose }) {
  const pathname = usePathname() || "/";
  const currentLang = getLangFromPath(pathname);
  const isRTL = currentLang === "fa";

  const [labels, setLabels] = useState({});

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const map = await fetchUiStrings(currentLang, "side");
      if (!cancelled) setLabels(map);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [currentLang]);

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
                <h3 className="text-lg font-bold text-heading">{labels.header}</h3>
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
                  {NAV_ITEMS.map(({ base }) => {
                    const href = buildUrl(currentLang, base);
                    const navKey = NAV_KEY_BY_BASE[base];
                    const label = labels[navKey];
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
                <p>{labels.footer}</p>
                <p className="mt-1 text-xs text-sidebar-text/60">{labels.copyRight}</p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
