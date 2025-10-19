import Link from "next/link";
import blogs from "@/content/blogs.json";
import BlogCard from "@components/BlogCard";
import products from "@/content/products.json";
import ProductCard from "@components/ProductCard";

export const metadata = {
  title: "توسعه مواد پیشرفته سیمرغ | خانه",
};

export default function Home() {
  return (
    <main className="mx-auto w-[95%] py-8">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-2xl 
        bg-card-bg/60 p-8 backdrop-blur-md shadow-lg"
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

        {/* Name & Introduction */}
        <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h1
              className="mb-3 text-[36px] font-extrabold leading-[1.2]
              text-heading md:text-[46px]"
            >
              توسعه مواد پیشرفته سیمرغ
            </h1>
            <p className="mb-6 text-text/85">
              از پژوهش تا محصول
              <br />
              طراحی، نمونه‌سازی و پیاده‌سازی راهکارهای نوآورانه در حوزه مواد
              پیشرفته
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/products" className="btn-frame btn-dark">
                مشاهده محصولات
              </Link>
              <Link href="/contact" className="btn-frame btn-accent">
                تماس با ما
              </Link>
            </div>
          </div>

          {/* Hero Card */}
          <div className="ms-auto flex w-full items-center justify-center">
            <div
              className="w-full max-w-[42rem] sm:max-w-[46rem] md:max-w-[50rem]
              rounded-2xl border border-white/30 bg-white/70 p-6
              shadow-xl backdrop-blur-md"
            >
              <h3 className="mb-2 font-semibold text-heading">چرا سیمرغ؟</h3>
              <ul className="space-y-2 text-text/85">
                {[
                  "پشتوانه ۲۰+ سال تجربه موسسان در پتروشیمی و فولاد",
                  "استانداردهای بین‌المللی، ماشین‌آلات پیشرفته و آزمایشگاه تخصصی",
                  "با شعار هوای پاک‌تر، بهره‌وری بالاتر و صنعت سبز",
                  "رویکرد صادراتی و حضور در بازارهای بین‌المللی",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span
                      className="grid h-6 w-6 place-items-center rounded-full
                      bg-icon-bg/10 text-icon-text"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M20 6 9 17l-5-5"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section
        className="mt-8 rounded-3xl p-10
        border border-white/30 bg-card-bg/80 shadow-lg backdrop-blur-md"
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

        <h2 className="mb-4 text-2xl font-bold text-heading">معرفی شرکت</h2>
        <div className="text-justify leading-8 text-text/95 text-pretty">
          <p>
            شرکت دانش بنیان توسعه مواد پیشرفته سیمرغ در سال ۱۴۰۳ با هدف توسعه
            فناوری‌های نوین در تولید انواع کاتالیست‌های خودرویی و با تکیه بر بیش
            از دو دهه تجربه موسسان خود در صنعت کاتالیست‌های پتروشیمی و فولاد
            کشور تاسیس گردید.
          </p>
          <p>
            این مجموعه با اتکا بر دانش بومی متخصصان ایرانی، بهره‌گیری از
            جدیدترین استانداردهای بین‌المللی، ماشین آلات پیشرفته و آزمایشگاه
            تخصصی کنترل کیفیت، ماموریت خود را در مسیر ارتقای کیفیت هوای کشور،
            افزایش بهره‌وری موتورهای احتراقی، حرکت به‌سوی صنعت سبز و پایدار و
            همچنین توسعه کاتالیست‌های صنایع پتروشیمی، فولاد و محیط‌زیستی بنیان
            نهاده است.
          </p>
          <p>
            در مسیر توسعه صنعتی، شرکت دانش بنیان توسعه مواد پیشرفته سیمرغ با
            تکیه بر توان تولیدی بالا، کنترل کیفی دقیق و پایبندی به استانداردهای
            جهانی و با توجه ویژه به تحقیقات و نوآوری، افق‌های تازه‌ای از حضور در
            بازارهای بین‌المللی را گشوده است. این شرکت صادرات محصولات خود به
            کشورهای منطقه و فراتر از آن را به عنوان یکی از اهداف راهبردی کلیدی
            خود دنبال می‌کند.
          </p>
          <p>
            ما باور داریم که آینده صنعت خودرو و صنایع پیشرفته ایران در گرو
            کیفیت، دانش و تعهد است و سیمرغ، به عنوان نماد ایرانی در صنعت
            کاتالیست کشور، خود را متعهد می‌داند تا هم‌پای فناوری‌های جهانی حرکت
            کرده و سهمی موثر در مسیر توسعه صنعتی و صادرات محور ایران ایفا نماید.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-heading">محصولات</h2>
          <Link href="/products" className="btn-frame btn-light">
            همه محصولات
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {products.slice(0, 3).map((p) => (
            <ProductCard
              key={p.slug}
              slug={p.slug}
              title={p.title}
              explanation={p.explanation}
              price={p.price}
              image={p.image}
            />
          ))}
        </div>
      </section>

      {/* Blogs */}
      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-heading">مقالات و پژوهش‌ها</h2>
          <Link href="/blogs" className="btn-frame btn-light">
            همه مقالات
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {blogs
            .slice(-2)
            .reverse()
            .map((b) => (
              <BlogCard
                key={b.slug}
                slug={b.slug}
                title={b.title}
                summary={b.summary}
                date={b.date}
                image={b.image}
              />
            ))}
        </div>
      </section>

      {/* Contact */}
      <section
        className="mt-12 relative overflow-hidden rounded-3xl p-6 sm:p-10
        bg-white/70 backdrop-blur-md
        border border-white/30 shadow-lg"
      >
        {/* Blobs */}
        <div
          className="pointer-events-none absolute -top-10 -left-10 h-48 w-48
          rounded-full bg-blob-1/30 blur-2xl"
        />
        <div
          className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48
          rounded-full bg-blob-2/40 blur-2xl"
        />

        <div
          className="relative flex flex-col items-center justify-between gap-4
          text-center md:flex-row md:text-right"
        >
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-heading">
              آماده شروع همکاری هستید؟
            </h3>
            <p className="mt-1 text-text/80">همین حالا با ما تماس بگیرید.</p>
          </div>
          <Link href="/contact" className="btn-frame btn-dark">
            تماس تلفنی
          </Link>
        </div>
      </section>
    </main>
  );
}
