import Image from "next/image";
import devices from "@/content/devicesfa.json";

export const metadata = {
  title: "توسعه مواد پیشرفته سیمرغ | دستگاه‌ها و تجهیزات",
};

export default function Devices() {
  return (
    <main className="mx-auto w-[95%] py-8" dir="rtl" lang="en">
      {/* Hero */}
      <section className="mt-10 mb-10">
        <div className="glass-surface p-10">
          <div className="soft-shine" />
          <div className="glass-ring" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-heading mb-4">
            دستگاه‌ها و تجهیزات
          </h1>
          <p className="text-justify leading-8 text-text">
            شرکت توسعه صنایع پیشرفته سیمرغ با هدف توسعه و بهینه‌سازی
            کاتالیست‌های خودرو، زیرساخت آزمایشگاهی مجهزی را در اختیار دارد که
            به‌طور خاص برای طراحی، ساخت و ارزیابی عملکرد این نوع کاتالیست‌ها
            به‌کار گرفته می‌شود. تجهیزات کلیدی و نقش آن‌ها در فرآیند توسعه
            کاتالیست خودرو عبارتند از:
          </p>
        </div>
      </section>

      {/* Devices */}
      <section className="mt-10 mb-10 space-y-12">
        {devices.map((d) => (
          <article key={d.id} className="glass-surface p-10">
            <div className="soft-shine" />
            <div className="glass-ring" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* Image */}
              <div className="order-1 md:order-2 glass-surface">
                <div
                  className="relative h-56 sm:h-64 md:w-full min-h-[240px]
                  rounded-xl overflow-hidden"
                >
                  {d.image ? (
                    <Image
                      src={d.image}
                      alt={d.title}
                      fill
                      sizes="(min-width:1024px) 50vw, 100vw"
                      className="object-contain object-center"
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
              <div className="order-2 md:order-1 glass-surface p-10">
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
      <section className="mt-10 mb-10">
        <div className="glass-surface p-10">
          <div className="soft-shine" />
          <div className="glass-ring" />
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
        </div>
      </section>
    </main>
  );
}
