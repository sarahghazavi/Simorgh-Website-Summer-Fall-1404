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
        bg-brand-500/10 p-8 backdrop-blur-md shadow-lg"
      >
        {/* Blobs */}
        <div
          className="pointer-events-none absolute -top-10 -left-10 h-48 w-48
          rounded-full bg-brand-300/30 blur-3xl"
        />
        <div
          className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48
          rounded-full bg-brand-200/40 blur-3xl"
        />

        {/* Name & Introduction */}
        <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h1
              className="mb-3 text-[36px] font-extrabold leading-[1.2]
              text-brand-950 md:text-[46px]"
            >
              توسعه مواد پیشرفته سیمرغ
            </h1>
            <p className="mb-6 text-brand-900/85">
              از پژوهش تا محصول
              <br />
              طراحی، نمونه‌سازی و پیاده‌سازی راهکارهای نوآورانه در حوزه مواد
              پیشرفته
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="rounded-full bg-brand-600 px-5 py-2 text-white
                hover:bg-brand-700/90 hover:shadow-md hover:shadow-brand-900/40
                transition-all duration-300"
              >
                مشاهده محصولات
              </Link>
              <Link href="/contact" className="nav-link rounded-full">
                تماس با ما
              </Link>
            </div>
          </div>

          {/* Hero Card */}
          <div className="ms-auto flex w-full items-center justify-center">
            <div
              className="w-full max-w-sm rounded-2xl 
              border border-white/30 bg-white/70 p-6 shadow-xl backdrop-blur-md"
            >
              <h3 className="mb-2 font-semibold text-brand-950">چرا سیمرغ؟</h3>
              <ul className="space-y-2 text-brand-900/85">
                {[
                  "تیم پژوهشی با تجربه",
                  "زیرساخت آزمایشگاهی کامل",
                  "همکاری صنعتی و دانشگاهی",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span
                      className="grid h-6 w-6 place-items-center rounded-full
                      bg-brand-500/10 text-brand-700"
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

      {/* Products */}
      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-brand-950">محصولات</h2>
          <Link href="/products" className="nav-link rounded-full">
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
          <h2 className="text-2xl font-bold text-brand-950">
            مقالات و پژوهش‌ها
          </h2>
          <Link href="/blogs" className="nav-link rounded-full">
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
      <section id="contact" className="mt-12">
        <div
          className="flex flex-col items-center justify-between gap-4
          rounded-2xl bg-brand-500/15 p-6 text-center shadow-lg backdrop-blur-md
          md:flex-row md:text-right"
        >
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-brand-950">
              آماده شروع همکاری هستید؟
            </h3>
            <p className="mt-1 text-brand-900/80">
              همین حالا با ما تماس بگیرید.
            </p>
          </div>
          <a
            href="tel:+989121234567"
            className="rounded-full bg-brand-600 ml-5 px-5 py-2 text-white 
              hover:bg-brand-700 transition-colors duration-200"
          >
            تماس تلفنی
          </a>
        </div>
      </section>
    </main>
  );
}
