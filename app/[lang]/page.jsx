import Link from "next/link";
import ProductCard from "@components/ProductCard";
import { redirect } from "next/navigation";

export const metadata = {
    title: "توسعه مواد پیشرفته سیمرغ | خانه",
};

const SUPPORTED_LANGS = ["fa", "en", "tr"];

// ✅ NEW: for output: "export" – tell Next which [lang] values to build
export function generateStaticParams() {
    return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

// Optional but good: no other dynamic params at runtime
export const dynamicParams = false;

// We will let Next statically fetch at build time;
// removing "no-store" because export pages must be static.
async function getProducts(lang) {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

    const res = await fetch(`${baseUrl}/api/products/?lang=${lang}`);
    if (!res.ok) {
        throw new Error("Failed to fetch products");
    }
    return res.json();
}

export default async function LangHome({ params: { lang } }) {
    if (!SUPPORTED_LANGS.includes(lang)) {
        // With generateStaticParams, this only runs for fa/en/tr anyway,
        // but it's safe to keep as a guard.
        redirect("/fa");
    }

    const products = await getProducts(lang);

    // For now, layout/texts are still Persian; only product data is translated.
    const isEnglish = lang === "en";
    const isRTL = lang === "fa";

    // While other pages are not migrated yet, keep these links compatible
    const productsHref = lang === "en" ? "/en/products" : "/products";
    const contactHref = lang === "en" ? "/en/contact" : "/contact";

    return (
        <main className="mx-auto w-[95%] py-8">
            {/* Name & Introduction */}
            <section className="mt-10 mb-10">
                <div className="glass-surface">
                    <div className="soft-shine" />
                    <div className="glass-ring" />

                    <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 p-10">
                        <div>
                            <h1
                                className="mb-5 text-[36px] font-extrabold leading-[1.2]
                text-heading md:text-[42px]"
                            >
                                توسعه مواد پیشرفته سیمرغ
                            </h1>
                            <p className="mb-9 text-text">
                                از پژوهش تا محصول
                                <br />
                                طراحی، نمونه‌سازی و پیاده‌سازی راهکارهای نوآورانه در حوزه مواد
                                پیشرفته
                            </p>

                            <div className="flex flex-wrap items-center gap-3">
                                <Link href={productsHref} className="btn-frame btn-dark">
                                    مشاهده محصولات
                                </Link>
                                <Link href={contactHref} className="btn-frame btn-accent">
                                    تماس با ما
                                </Link>
                            </div>
                        </div>

                        {/* Hero Card */}
                        <div className="ms-auto flex w-full items-center justify-center pt-10">
                            <div>
                                <h3 className="mb-2 font-semibold text-heading">چرا سیمرغ؟</h3>
                                <ul className="space-y-2 text-text">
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
                </div>
            </section>

            {/* Introduction (paste your original intro paragraphs here) */}
            <section className="mt-10 mb-10">
                <div className="glass-surface">
                    <div className="soft-shine" />
                    <div className="glass-ring" />
                    <div className="relative z-10 gap-8 p-10">
                        <h2 className="mb-4 text-2xl font-bold text-heading">معرفی شرکت</h2>
                        <div className="text-justify text-text text-pretty">
                            {/* your <p>...</p> blocks from old app/page.jsx */}
                        </div>
                    </div>
                </div>
            </section>

            {/* Products */}
            <section className="mt-12">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-heading">محصولات</h2>
                    <Link href={productsHref} className="btn-frame btn-light">
                        همه محصولات
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {products.slice(0, 3).map((p) => (
                        <ProductCard
                            key={p.slug}
                            slug={p.slug}
                            title={p.translation?.name ?? p.slug}
                            explanation={p.translation?.short_description ?? ""}
                            price={p.price ?? 0}
                            image={p.image_url || "/images/products/catabox.jpg"}
                        />
                    ))}
                </div>
            </section>

            {/* Contact */}
            <section className="mt-10">
                <div className="glass-surface">
                    <div className="soft-shine" />
                    <div className="glass-ring" />
                    <div
                        className="relative flex flex-col items-center justify-between z-10 gap-4 p-10
            text-center md:flex-row md:text-right"
                    >
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-heading">
                                آماده شروع همکاری هستید؟
                            </h3>
                            <p className="mt-6 text-text">همین حالا با ما تماس بگیرید.</p>
                        </div>
                        <Link href={contactHref} className="btn-frame btn-dark mt-10">
                            تماس تلفنی
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
