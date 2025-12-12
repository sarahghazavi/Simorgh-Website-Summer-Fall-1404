import Link from "next/link";
import ProductCard from "@components/ProductCard";
import { redirect } from "next/navigation";
import { buildUrl } from "@/lib/i18n";
import { fetchUiStrings } from "@/lib/uiClient";

export async function generateMetadata({ params }) {
    const lang = params?.lang || "fa";
    const metadata = await fetchUiStrings(lang, "metadata");
    return { title: metadata.title + " | " + metadata.home };
}

const SUPPORTED_LANGS = ["fa", "en", "tr"];

async function getProducts(lang) {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
    const res = await fetch(`${baseUrl}/api/products/?lang=${lang}`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
}

async function getHomeStrings(lang) {
    return fetchUiStrings(lang, "home");
}

export default async function Home({ params: { lang } }) {
    if (!SUPPORTED_LANGS.includes(lang)) redirect("/fa");

    const [products, T] = await Promise.all([
        getProducts(lang),
        getHomeStrings(lang),
    ]);

    const isRTL = lang === "fa";
    const productsHref = buildUrl(lang, "/products");
    const contactHref = buildUrl(lang, "/contact");

    const whyBullets = [
        T.whyBullet1,
        T.whyBullet2,
        T.whyBullet3,
        T.whyBullet4,
    ].filter(Boolean);

    const introParagraphs = [
        T.introP1,
        T.introP2,
        T.introP3,
        T.introP4,
    ].filter(Boolean);

    return (
        <main className="mx-auto w-[95%] py-8" dir={isRTL ? "rtl" : "ltr"} lang={lang}>
            {/* Name & Introduction */}
            <section className="mt-10 mb-10">
                <div className="glass-surface">
                    <div className="soft-shine" />
                    <div className="glass-ring" />

                    <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 p-10">
                        <div>
                            <h1 className="mb-5 text-[36px] font-extrabold leading-[1.2]
                            text-heading md:text-[42px]">{T.heroTitle}</h1>
                            <p className="mb-9 text-text">
                                {T.heroSubtitleLine1}
                                <br />
                                {T.heroSubtitleLine2}
                            </p>

                            <div className="flex flex-wrap items-center gap-3">
                                <Link href={productsHref} className="btn-frame btn-dark">
                                    {T.productsCta}
                                </Link>
                                <Link href={contactHref} className="btn-frame btn-accent">
                                    {T.contactButton}
                                </Link>
                            </div>
                        </div>

                        {/* Hero Card */}
                        <div className="ms-auto flex w-full items-center justify-center pt-10">
                            <div>
                                <h3 className="mb-2 font-semibold text-heading">{T.whyTitle}</h3>
                                <ul className="space-y-2 text-text">
                                    {whyBullets.map((t) => (
                                        <li key={t} className="flex items-center gap-2">
                                            <span className="grid h-6 w-6 place-items-center rounded-full
                                            bg-icon-bg/10 text-icon-text">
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

            {/* Introduction */}
            <section className="mt-10 mb-10">
                <div className="glass-surface">
                    <div className="soft-shine" />
                    <div className="glass-ring" />
                    <div className="relative z-10 gap-8 p-10">
                        <h2 className="mb-4 text-2xl font-bold text-heading">{T.introTitle}</h2>
                        <div className="text-justify text-text text-pretty">
                            {introParagraphs.map((p) => (
                                <p key={p}>{p}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Products */}
            <section className="mt-12">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-heading">{T.productsTitle}</h2>
                    <Link href={productsHref} className="btn-frame btn-light">
                        {T.productsCta}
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
                    <div className="relative flex flex-col items-center justify-between z-10 gap-4 p-10
                    text-center md:flex-row md:text-right">
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-heading">
                                {T.contactCtaTitle}
                            </h3>
                            <p className="mt-6 text-text">{T.contactCtaText}</p>
                        </div>
                        <Link href={contactHref} className="btn-frame btn-dark mt-10">
                            {T.contactButton}
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
