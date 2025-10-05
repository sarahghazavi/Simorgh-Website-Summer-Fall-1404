import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mx-auto mt-12 mb-5 w-[95%] rounded-2xl
                bg-teal-500/15 backdrop-blur-md shadow-lg"
    >
      <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-4">
        {/* Logo & Brand Name */}
        <div className="col-span-1 flex items-start gap-3">
          <Image
            src="/logo.jpg"
            alt="logo"
            width={48}
            height={48}
            className="rounded-full object-contain"
          />
          <div>
            <h3 className="text-teal-950 font-bold">
              توسعه مواد پیشرفته سیمرغ
            </h3>
            <p className="mt-2 text-sm text-teal-950/70">
              پژوهش، توسعه و ارائه محصولات و خدمات در حوزه مواد پیشرفته
            </p>
          </div>
        </div>

        {/* Quick Access Links */}
        <nav className="md:ms-auto">
          <h4 className="mb-3 text-teal-950 font-bold">دسترسی سریع</h4>
          <ul className="space-y-3 mt-1">
            <li>
              <Link href="/" className="footer-link">
                خانه
              </Link>
            </li>
            <li>
              <Link href="/products" className="footer-link">
                محصولات و خدمات
              </Link>
            </li>
            <li>
              <Link href="/blogs" className="footer-link">
                مقالات و پژوهش‌ها
              </Link>
            </li>
            <li>
              <Link href="/terms" className="footer-link">
                قوانین و شرایط
              </Link>
            </li>
            <li>
              <Link href="/about" className="footer-link">
                درباره ما
              </Link>
            </li>
            <li>
              <Link href="/contact" className="footer-link">
                تماس با ما
              </Link>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h4 className="mb-3 text-teal-950 font-bold">ارتباط با ما</h4>
          <ul className="space-y-3 text-teal-950">
            {/* Phone */}
            <li className="flex items-center gap-3">
              <div
                className="grid h-9 w-9 place-items-center rounded-full
                bg-white/80 text-teal-700 shadow-md"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 16.92v2a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.1 3.9 2 2 0 0 1 4.11 2h2a20 20 0 0 0 .57 2.61 2 2 0 0 1-.45 2.11L7 9a16 16 0 0 0 6 6l.56-1.23a2 2 0 0 1 2.11-.45c.84.26 1.71.45 2.61.57A2 2 0 0 1 22 16.92Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <a href="tel:+989121234567" className="footer-link inline-block">
                0912-123-4567
              </a>
            </li>

            {/* Email */}
            <li className="flex items-center gap-3">
              <div
                className="grid h-9 w-9 place-items-center rounded-full
               bg-white/80 text-teal-700 shadow-md"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
              <a
                href="mailto:info@simorgh.ir"
                className="footer-link inline-block"
              >
                info@simorgh.ir
              </a>
            </li>

            {/* Address */}
            <li className="flex items-center gap-3">
              <div
                className="grid h-9 w-9 place-items-center rounded-full
                bg-white/80 text-teal-700 shadow-md"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
              <a href="maps.google" className="footer-link inline-block">
                تهران، شیخ بهایی
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="mb-3 text-teal-950 font-bold">شبکه‌های اجتماعی</h4>
          <div className="flex justify-center items-center gap-4">
            <a
              href="https://t.me/"
              aria-label="Telegram"
              className="nav-link !p-2 rounded-full cursor-pointer
              transition-all duration-200
              hover:bg-[#37B7EA] hover:text-white"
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
            <a
              href="https://instagram.com/"
              aria-label="Instagram"
              className="nav-link !p-2 rounded-full cursor-pointer
              transition-all duration-200
              hover:bg-[#FD5D93] hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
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
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="flex flex-col-reverse items-center justify-between
        gap-3 border-t border-white/30 px-6 py-3 text-sm text-teal-900/80 md:flex-row"
      >
        <span>© {year} توسعه مواد پیشرفته سیمرغ — همه حقوق محفوظ است.</span>
        <div className="flex items-center gap-3">
          <Link href="/privacy" className="footer-link">
            حریم خصوصی
          </Link>
          <Link href="/terms" className="footer-link">
            قوانین و شرایط
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
