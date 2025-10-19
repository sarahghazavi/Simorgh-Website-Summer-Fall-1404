import Image from "next/image";
import devices from "@/content/devices.json";

export const metadata = {
  title: "توسعه مواد پیشرفته سیمرغ | دستگاه‌ها و تجهیزات",
};

export default function Devices() {
  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Hero */}
      <section
        className="rounded-2xl p-6 sm:p-8
        border border-white/30 bg-card-bg/70 shadow-lg backdrop-blur-md"
      >
        {/* Blobs */}
        <div
          className="pointer-events-none absolute -top-10 -left-10 h-48 w-48
          rounded-full bg-blob-1/30 blur-3xl"
        />
        <div
          className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48
          rounded-full bg-blob-2/40 blur-3xl"
        />

        <h1 className="text-2xl sm:text-3xl font-extrabold text-heading mb-4">
          دستگاه‌ها و تجهیزات
        </h1>
        <p className="text-justify leading-8 text-text">
          شرکت توسعه صنایع پیشرفته سیمرغ با هدف توسعه و بهینه‌سازی کاتالیست‌های
          خودرو، زیرساخت آزمایشگاهی مجهزی را در اختیار دارد که به‌طور خاص برای
          طراحی، ساخت و ارزیابی عملکرد این نوع کاتالیست‌ها به‌کار گرفته می‌شود.
          تجهیزات کلیدی و نقش آن‌ها در فرآیند توسعه کاتالیست خودرو عبارتند از:
        </p>
      </section>

      {/* Devices */}
      <section className="space-y-12">
        {devices.map((d) => (
          <article
            key={d.id}
            className="overflow-hidden rounded-2xl p-5
            border border-white/30 bg-card-bg/20 shadow-lg backdrop-blur-md"
          >
            {/* Blobs */}
            <div
              className="pointer-events-none absolute -top-10 -left-10 h-48 w-48
              rounded-full bg-blob-1/20 blur-3xl"
            />
            <div
              className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48
              rounded-full bg-blob-2/20 blur-3xl"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* Image */}
              <div
                className="order-1 md:order-2 rounded-xl overflow-hidden
                border border-white/30 bg-card-bg/80 shadow-md"
              >
                <div className="relative h-56 sm:h-64 md:h-full min-h-[240px]">
                  {d.image ? (
                    <Image
                      src={d.image}
                      alt={d.title}
                      fill
                      sizes="(min-width:1024px) 50vw, 100vw"
                      className="object-cover object-center"
                      priority={d.id === 1}
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center text-image-bg">
                      تصویر موجود نیست
                    </div>
                  )}
                </div>
              </div>

              {/* Text */}
              <div
                className="order-2 md:order-1 rounded-xl
                border border-white/30 bg-card-bg/80 p-6 shadow-md"
              >
                <h2 className="text-xl font-bold text-heading mb-4">
                  {d.title}
                </h2>
                {d.summary && (
                  <p className="text-text leading-8 mb-3 text-justify">
                    {d.summary}
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Summary */}
      <section
        className="rounded-2xl p-6 sm:p-8
        border border-white/30 bg-card-bg/70 shadow-lg backdrop-blur-md"
      >
        {/* Blobs */}
        <div
          className="pointer-events-none absolute -top-10 -left-10 h-48 w-48
          rounded-full bg-blob-1/30 blur-3xl"
        />
        <div
          className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48
          rounded-full bg-blob-2/40 blur-3xl"
        />

        <h1 className="text-2xl sm:text-3xl font-extrabold text-heading mb-4">
          جمع بندی
        </h1>
        <p className="text-justify leading-8 text-text">
          ترکیب این تجهیزات آزمایشگاهی، شرکت توسعه صنایع پیشرفته سیمرغ را قادر
          می‌سازد تا کلیه مراحل طراحی، سنتز، ایجینگ، مشخصه‌یابی و تست عملکرد
          کاتالیست‌های خودرو را به‌صورت جامع و دقیق انجام دهد. این زیرساخت‌ها
          بستر مطمئنی برای تولید کاتالیست‌های نسل جدید با بازده بالا، طول عمر
          طولانی و انطباق کامل با استانداردهای بین‌المللی آلایندگی فراهم
          می‌سازد.
        </p>
      </section>
    </main>
  );
}
