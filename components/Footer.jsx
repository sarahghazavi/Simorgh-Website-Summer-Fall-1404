"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getLangFromPath, buildUrl } from "@/lib/i18n";
import { fetchUiStrings } from "@/lib/uiClient";

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname() || "/";
  const currentLang = getLangFromPath(pathname);
  const isRTL = currentLang === "fa";

  const [labels, setLabels] = useState({});
  const [metaLabels, setMetaLabels] = useState({});

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [footerMap, metaMap] = await Promise.all([
        fetchUiStrings(currentLang, "footer"),
        fetchUiStrings(currentLang, "metadata"),
      ]);
      if (!cancelled) {
        setLabels(footerMap || {});
        setMetaLabels(metaMap || {});
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [currentLang]);

  const homeHref = buildUrl(currentLang, "/");
  const productsHref = buildUrl(currentLang, "/products");
  const devicesHref = buildUrl(currentLang, "/devices");
  const aboutHref = buildUrl(currentLang, "/about");
  const contactHref = buildUrl(currentLang, "/contact");

  return (
    <footer
      className="relative mx-auto mt-12 mb-6 w-[95%] rounded-4xl p-8
      bg-footer-bg backdrop-blur-md shadow-lg overflow-hidden glass-surface"
      aria-label={labels.ariaLabel}
      dir={isRTL ? "rtl" : "ltr"}
      lang={currentLang}
    >
      <div className="glass-ring ring-4" />

      {/* Feather Symbol */}
      <div className="pointer-events-none absolute -left-10 bottom-6 hidden sm:block">
        <Image
          src="/images/simurgh-symbol.png"
          alt=""
          width={260}
          height={260}
          className="object-contain select-none
          opacity-95
          filter brightness-[2.5] contrast-[180%] saturate-[200%]
          mix-blend-overlay
          drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]"
        />
      </div>

      <div
        className="grid grid-cols-1 gap-y-8 gap-4 py-6
        md:[grid-template-columns:15%_18%_2%_20%_2%_35%] md:py-8"
      >
        {/* 1. Logo */}
        <div className="flex items-center justify-center">
          <Image
            src="/images/logo-full.png"
            alt="Simurgh logo"
            width={180}
            height={80}
            className="object-contain"
          />
        </div>

        {/* 2. Brand Name */}
        <div className={isRTL ? "text-right" : ""}>
          <h3 className="mb-4 text-footer-heading font-bold">{labels.brand}</h3>
          <p className={"text-footer-heading " + (isRTL ? "text-justify" : "text-left")}>
            {labels.slogan}
          </p>
        </div>

        <div />

        {/* 3. Quick Access Links */}
        <nav className={isRTL ? "text-right" : ""}>
          <h4 className="mb-4 text-footer-heading font-bold">{labels.quickAccess}</h4>
          <ul className="space-y-3">
            <li>
              <Link href={homeHref} className="footer-link">{metaLabels.home}</Link>
            </li>
            <li>
              <Link href={productsHref} className="footer-link">{metaLabels.products}</Link>
            </li>
            <li>
              <Link href={devicesHref} className="footer-link">{metaLabels.devices}</Link>
            </li>
            <li>
              <Link href={aboutHref} className="footer-link">{metaLabels.about}</Link>
            </li>
            <li>
              <Link href={contactHref} className="footer-link">{metaLabels.contact}</Link>
            </li>
          </ul>
        </nav>

        <div />

        {/* 4. Contact */}
        <div className={isRTL ? "text-right" : ""}>
          <h4 className="mb-4 text-footer-heading font-bold">{labels.contactHeading}</h4>
          <ul className="space-y-4 text-footer-heading">
            {/* Phone */}
            <li className="flex items-center gap-5">
              <div
                className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full
                bg-white/80 text-footer-icon-text shadow-md"
              >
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
              </div>
              <a href={`tel:${labels.phone}`} className="footer-link break-words">
                {labels.phone}
              </a>
            </li>

            {/* Email */}
            <li className="flex items-center gap-5">
              <div
                className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full
                bg-white/80 text-footer-icon-text shadow-md"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m22 6-10 7L2 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <a href={`mailto:${labels.email}`} className="footer-link break-words">
                {labels.email}
              </a>
            </li>

            {/* Address */}
            <li className="flex items-center gap-5">
              <div
                className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full
                bg-white/80 text-footer-icon-text shadow-md"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 21s-8-7.58-8-12a8 8 0 0 1 16 0c0 4.42-8 12-8 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="9"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <a
                href="https://maps.app.goo.gl/oMPzSHADwCWBruuk9"
                className="footer-link break-words text-justify"
              >
                {labels.address}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="flex flex-col-reverse items-center justify-between gap-3
        border-t border-white/30 text-footer-text/80
        px-4 py-5 text-xs sm:text-sm md:flex-row md:justify-between md:gap-0"
      >
        {/* Social */}
        <div className="flex flex-col items-center gap-3 md:flex-row md:gap-4">
          <h4 className="text-footer-heading font-bold">{labels.socialHeading}</h4>
          <div className="flex items-center gap-4">
            {/* Telegram */}
            <a
              href="https://t.me/"
              aria-label="Telegram"
              className="social-icons hover:bg-[#37B7EA]"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="translate-x-[-1px] translate-y-[1px]"
                aria-hidden="true"
              >
                <path
                  d="M22 2 11 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 2 15 22l-4-9-9-4Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/"
              aria-label="Instagram"
              className="social-icons hover:bg-[#FD5D93]"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="5"
                  ry="5"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/"
              aria-label="LinkedIn"
              className="social-icons hover:bg-[#0a66c2]"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="translate-x-[0.5px] translate-y-[-1.5px]"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.036-1.849-3.036-1.851 0-2.134 1.445-2.134 2.939v5.666H9.356V9h3.554v1.561h.049c.495-.9 1.702-1.849 3.504-1.849 3.746 0 4.984 2.468 4.984 5.676v6.064ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM6.814 20.452H3.861V9h2.953v11.452Z" />
              </svg>
            </a>
          </div>
        </div>

        <span
          className={"text-center " + (isRTL ? "md:text-right" : "md:text-left")}>
          © {year} {labels.brand} — {labels.copyrightSuffix}
        </span>
      </div>
    </footer>
  );
}
