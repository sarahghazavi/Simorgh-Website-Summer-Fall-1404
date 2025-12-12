import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { buildUrl } from "@/lib/i18n";
import { fetchUiStrings } from "@/lib/uiClient";

const SUPPORTED_LANGS = ["fa", "en", "tr"];

async function getProduct(lang, slug) {
    const API = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${API}/api/products/${slug}/?lang=${lang}`, { cache: "force-cache" });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to fetch product");
    return res.json();
}

async function getAllSlugs() {
    const API = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

    const langs = ["fa", "en", "tr"];
    const results = await Promise.all(
        langs.map(async (l) => {
            const res = await fetch(`${API}/api/products/?lang=${l}`, { cache: "force-cache" });
            if (!res.ok) return [];
            const list = await res.json();
            return list.map((p) => p.slug).filter(Boolean);
        })
    );

    return [...new Set(results.flat())];
}

export async function generateStaticParams() {
    const slugs = await getAllSlugs();
    return slugs.flatMap((slug) => [
        { lang: "fa", slug },
        { lang: "en", slug },
        { lang: "tr", slug },
    ]);
}

export async function generateMetadata({ params }) {
    const lang = params?.lang || "fa";
    const slug = params?.slug;

    const [metadata, product] = await Promise.all([
        fetchUiStrings(lang, "metadata"),
        getProduct(lang, slug),
    ]);

    const productName = product?.translation?.name || slug;

    return {
        title: product
            ? `${metadata.title} | ${productName}`
            : `${metadata.title} | ${metadata.products} | ${metadata.notFound || "Not found"}`,
    };
}

export default async function ProductDetail({ params }) {
    const lang = params?.lang;
    const slug = params?.slug;

    if (!SUPPORTED_LANGS.includes(lang)) redirect("/fa");

    const [product, T] = await Promise.all([
        getProduct(lang, slug),
        fetchUiStrings(lang, "product_detail"),
    ]);

    if (!product) notFound();

    const isRTL = lang === "fa";
    const backHref = buildUrl(lang, "/products");

    const title = product.translation?.name ?? product.slug;
    const explanation = product.translation?.description ?? product.translation?.short_description ?? "";

    const image = product.image_url || "/images/products/catabox.jpg";

    return (
        <section
            className="mx-auto w-[95%] max-w-5xl py-10"
            dir={isRTL ? "rtl" : "ltr"}
            lang={lang}
        >
            <div
                className="relative glass-surface overflow-hidden rounded-3xl
                shadow-xl backdrop-blur-2xl p-7"
            >
                <div className="soft-shine" />
                <div className="glass-ring" />

                <div className="relative z-10 grid md:grid-cols-[1fr_1.2fr] gap-10 items-start">
                    {/* Product Image */}
                    <div
                        className="relative mx-auto aspect-square max-w-[380px] w-full rounded-2xl
                        overflow-hidden bg-neutral-500/30"
                    >
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-contain"
                            sizes="(min-width: 768px) 35vw, 100vw"
                        />
                        <div className="glass-ring ring-5" />
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col justify-start space-y-5 mt-10">
                        <h1 className="text-2xl md:text-3xl font-bold text-heading">{title}</h1>

                        {explanation && (
                            <div className="border-t border-neutral-600/30 pt-4">
                                <p className="text-text leading-relaxed text-base md:text-lg">
                                    {explanation}
                                </p>
                            </div>
                        )}

                        {product.price != null && (
                            <div className="border-t border-white/30 pt-4 text-text text-base">
                                <span className="font-semibold text-heading">
                                    {T.priceLabel}
                                </span>
                                {": "}
                                {Number(product.price).toLocaleString(lang === "fa" ? "fa-IR" : "en-US")}{" "}
                                {T.currency}
                            </div>
                        )}
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t-2 border-neutral-600/30 mt-8 mr-6 pt-6 flex justify-start">
                    <Link href={backHref} className="btn-frame btn-light">
                        {T.backToProducts}
                    </Link>
                </div>
            </div>
        </section>
    );
}