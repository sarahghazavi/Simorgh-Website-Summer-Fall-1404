export const metadata = {
  title: "توسعه مواد پیشرفته سیمرغ | حریم خصوصی",
};

export default function PrivacyPage() {
  const lastUpdate = new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <main className="mx-auto w-[95%] py-10">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-3xl p-6 sm:p-10
              bg-white/70 backdrop-blur-md border border-white/30 shadow-lg"
      >
        <div
          className="pointer-events-none absolute -top-14 -left-14 h-52 w-52 rounded-full
                bg-blob-1/25 blur-3xl"
        />
        <div
          className="pointer-events-none absolute -bottom-14 -right-14 h-56 w-56 rounded-full
                bg-blob-2/30 blur-3xl"
        />

        <div className="relative">
          <h1 className="text-2xl sm:text-3xl font-bold text-heading mb-2">
            حریم خصوصی
          </h1>
          <p className="text-text/70">آخرین به‌روزرسانی: {lastUpdate}</p>
        </div>
      </section>

      {/* Content */}
      <article
        className="relative overflow-hidden rounded-2xl p-6 sm:p-8 mt-8
          bg-white/85 backdrop-blur-md border border-white/40 shadow-md"
      >
        <div
          className="pointer-events-none absolute -top-24 -right-20 h-64 w-64
            rounded-full bg-blob-1/20 blur-3xl"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-24 h-64 w-64
            rounded-full bg-blob-2/25 blur-3xl"
        />

        <div className="relative space-y-8">
          <section>
            <h2 className="text-xl font-bold text-heading mb-2">
              ۱) اطلاعاتی که گردآوری می‌کنیم
            </h2>
            <ul className="list-disc pr-6 space-y-2 text-text/90 leading-8">
              <li>
                اطلاعات تماس که در فرم‌ها وارد می‌کنید (نام، ایمیل و تلفن)
              </li>
              <li>
                داده‌های فنی و کاربری غیرشخصی برای بهبود تجربه (مانند صفحات
                بازدیدشده، نوع مرورگر، زمان مراجعه و ...)
              </li>
              <li>کوکی‌ها برای حفظ تنظیمات و تحلیل استفاده کلی از سایت</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-heading mb-2">
              ۲) نحوه استفاده از اطلاعات
            </h2>
            <ul className="list-disc pr-6 space-y-2 text-text/90 leading-8">
              <li>
                پاسخ‌گویی به پیام‌ها، ارائه پیش‌فاکتور و پیگیری درخواست‌ها
              </li>
              <li>بهبود محتوا و عملکرد وب‌سایت و تحلیل روندهای کلی استفاده</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-heading mb-2">
              ۳) اشتراک‌گذاری اطلاعات
            </h2>
            <p className="text-text/90 leading-8">
              اطلاعات شخصی بدون اجازه شما فروخته یا اجاره داده نمی‌شود. ممکن است
              داده‌ها با ارائه‌دهندگان خدمات زیرساختی (هاست/تحلیل ترافیک)
              به‌صورت محدود و منطبق با قوانین و صرفا برای اهداف عملیاتی به
              اشتراک گذاشته شود. در موارد الزامی قانونی نیز ممکن است اطلاعات بنا
              به درخواست مراجع صالح ارائه شود.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-heading mb-2">۴) کوکی‌ها</h2>
            <p className="text-text/90 leading-8">
              این وب‌سایت از کوکی برای ارائه تجربه بهتر استفاده می‌کند.
              می‌توانید کوکی‌ها را از طریق تنظیمات مرورگر مدیریت یا غیرفعال
              کنید؛ با این حال ممکن است برخی بخش‌ها به درستی عمل نکنند.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
