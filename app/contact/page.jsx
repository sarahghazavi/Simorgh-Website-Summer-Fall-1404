"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const data = Object.fromEntries(new FormData(e.currentTarget));

    // TODO: connect to backend (Django API) later
    setTimeout(() => {
      setLoading(false);
      setStatus({
        type: "success",
        msg: "پیام شما با موفقیت ارسال شد. به‌زودی با شما تماس می‌گیریم.",
      });
      e.currentTarget.reset();
    }, 700);
  }

  return (
    <main className="mx-auto w-[95%] py-10">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-3xl p-6 sm:p-10
        bg-white/70 backdrop-blur-md border border-white/30 shadow-lg"
      >
        {/* Blobs */}
        <div
          className="pointer-events-none absolute -top-10 -left-10 h-40 w-40
          rounded-full bg-blob-1/30 blur-3xl"
        />
        <div
          className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44
          rounded-full bg-blob-2/40 blur-3xl"
        />

        <div className="relative">
          <h1 className="text-2xl sm:text-3xl font-bold text-heading mb-3">
            تماس با سیمرغ
          </h1>
          <p className="text-text/80">
            برای مشاوره، استعلام محصول یا همکاری پژوهشی می‌توانید از فرم زیر،
            ایمیل و تلفن استفاده کنید.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Contact Info */}
        <aside
          className="rounded-2xl p-6
          bg-white/80 backdrop-blur-md border border-white/40 shadow-md"
        >
          <h2 className="text-xl font-semibold text-heading mb-4">
            راه‌های ارتباطی
          </h2>

          <ul className="space-y-8 text-text">
            {/* Phone */}
            <li className="flex items-center gap-3">
              <div
                className="grid h-10 w-10 place-items-center rounded-full
                text-icon-text bg-navbar-icon-bg/90 shadow-md"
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
              <div className="flex-1">
                <div className="font-medium mb-2 px-2">تلفن</div>
                <a
                  href="tel:021-88053068"
                  className="footer-link px-2 text-text inline-block ml-2"
                >
                  021-88053068
                </a>
                <a
                  href="tel:021-88053069"
                  className="footer-link px-2 text-text inline-block"
                >
                  021-88053069
                </a>
              </div>
            </li>

            {/* Email */}
            <li className="flex items-center gap-3">
              <div
                className="grid h-10 w-10 place-items-center rounded-full
                text-icon-text bg-navbar-icon-bg/90 shadow-md"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="m22 6-10 7L2 6"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-medium mb-2 px-2">ایمیل</div>
                <a
                  href="mailto:info@simurghchem.com"
                  className="footer-link px-2 text-text inline-block"
                >
                  info@simurghchem.com
                </a>
              </div>
            </li>

            {/* Address */}
            <li className="flex items-center gap-3">
              <div
                className="grid h-10 w-10 place-items-center rounded-full
                text-icon-text bg-navbar-icon-bg/90 shadow-md"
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
              <div className="flex-1">
                <div className="font-medium mb-2 px-2">آدرس</div>
                <span className="px-2 text-text block">
                  تهران، ونک، ملاصدرا، بین شیراز و شیخ بهایی، ساختمان ۱۵۰، طبقه
                  ۳، طبقه ۹
                </span>
              </div>
            </li>

            {/* Address Factory */}
            <li className="flex items-center gap-3">
              <div
                className="grid h-10 w-10 place-items-center rounded-full
                text-icon-text bg-navbar-icon-bg/90 shadow-md"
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
              <div className="flex-1">
                <div className="font-medium mb-2 px-2">آدرس کارخانه</div>
                <span className="px-2 text-text block">
                  قزوین، شهرک صنعتی کاسپین ۱، کمربندی دهخدا، خیابان شریعتی، شرکت
                  سیمرغ
                  <br />
                  کد پستی: ۱۴۳۵۸۶۴۶۳۳
                </span>
              </div>
            </li>

            {/* Hours */}
            <li className="flex items-center gap-3">
              <div
                className="grid h-10 w-10 place-items-center rounded-full
                text-icon-text bg-navbar-icon-bg/90 shadow-md"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 7v5l3 2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-medium mb-2 px-2">ساعات پاسخ‌گویی</div>
                <span className="px-2 text-text block">
                  شنبه تا چهارشنبه، ۹ تا ۱۷
                </span>
              </div>
            </li>
          </ul>

          {/* Quick Actions */}
          <div className="mt-20 flex items-center gap-3">
            <a href="tel:021-88053068-69" className="btn-frame btn-dark">
              تماس تلفنی
            </a>
            <a href="mailto:info@simorgh.ir" className="btn-frame btn-accent">
              ارسال ایمیل
            </a>
          </div>
        </aside>

        {/* Form */}
        <section
          className="rounded-2xl p-6
          bg-white/80 backdrop-blur-md border border-white/40 shadow-md"
        >
          <h2 className="text-xl font-semibold text-heading mb-4">فرم تماس</h2>

          {status && (
            <div
              className={`mb-4 rounded-xl px-4 py-3 text-sm ${
                status.type === "success"
                  ? "bg-primary-50 text-primary-800"
                  : "bg-accent-50 text-accent-800"
              }`}
            >
              {status.msg}
            </div>
          )}

          <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-text mb-4">
                  نام و نام‌خانوادگی
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-xl px-3 py-2 outline-none
                  border border-navbar-bg/40 bg-white/90
                  focus:ring-2 focus:ring-navbar-bg/40"
                  placeholder="محمد قاسمی"
                />
              </div>
              <div>
                <label className="block text-sm text-text mb-4">ایمیل</label>
                <input
                  name="email"
                  type="email"
                  dir="ltr"
                  required
                  className="w-full rounded-xl px-3 py-2 outline-none
                  border border-navbar-bg/40 bg-white/90
                  focus:ring-2 focus:ring-navbar-bg/40"
                  placeholder="example@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-text mb-4">تلفن</label>
                <input
                  name="phone"
                  type="tel"
                  dir="ltr"
                  className="w-full rounded-xl px-3 py-2 outline-none
                  border border-navbar-bg/40 bg-white/90
                  focus:ring-2 focus:ring-navbar-bg/40"
                  placeholder="0912xxxxxxx"
                />
              </div>
              <div>
                <label className="block text-sm text-text mb-4">موضوع</label>
                <input
                  name="subject"
                  type="text"
                  className="w-full rounded-xl px-3 py-2 outline-none
                  border border-navbar-bg/40 bg-white/90
                  focus:ring-2 focus:ring-navbar-bg/40"
                  placeholder="موضوع پیام"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-text mb-4">متن پیام</label>
              <textarea
                name="message"
                rows={5}
                required
                className="w-full rounded-xl px-3 py-2 outline-none
                border border-navbar-bg/40 bg-white/90
                focus:ring-2 focus:ring-navbar-bg/40"
                placeholder="سلام... "
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="btn-frame btn-accent disabled:opacity-60
                disabled:cursor-none hover:cursor-pointer"
              >
                {loading ? "در حال ارسال..." : "ارسال پیام"}
              </button>
              <Link href="/" className="btn-frame btn-light">
                بازگشت به خانه
              </Link>
            </div>
          </form>
        </section>
      </section>

      {/* Map */}
      <section
        className="mt-6 rounded-2xl overflow-hidden
        border border-white/30 shadow-md bg-white/70 backdrop-blur-md"
      >
        <div className="aspect-[16/9]">
          <iframe
            title="map"
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d337.68864414401844!2d51.398977205505076!3d35.75655921264343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2suk!4v1760302633624!5m2!1sen!2suk"
          />
        </div>
      </section>
    </main>
  );
}
