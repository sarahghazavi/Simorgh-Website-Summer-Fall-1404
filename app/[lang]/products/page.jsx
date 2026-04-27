import { redirect } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { fetchUiStrings, getProductsStatic } from "@/lib/uiClient";

export async function generateMetadata({ params }) {
    const lang = params?.lang || "fa";
    const metadata = await fetchUiStrings(lang, "metadata");
    return { title: metadata.title + " | " + metadata.products };
}

const SUPPORTED_LANGS = ["fa", "en", "tr"];

export default async function Products({ params }) {
    const lang = params.lang;

    if (!SUPPORTED_LANGS.includes(lang)) redirect("/fa");

    const [products, T] = await Promise.all([
        getProductsStatic(lang),
        fetchUiStrings(lang, "products")
    ]);

    const isRTL = lang === "fa";

    return (
        <section
            className="mx-auto w-[95%] py-8"
            dir={isRTL ? "rtl" : "ltr"}
            lang={lang}
        >
            <h1 className="m-10 text-2xl font-bold text-heading">{T.title}</h1>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {products.map((p) => (
                    <ProductCard
                        key={p.slug}
                        slug={p.slug}
                        title={p.translation?.name ?? p.slug}
                        explanation={p.translation?.short_description ?? ""}
                        price={p.price ?? null}
                        image={p.image_url || "/images/products/catabox.jpg"} />
                ))}
            </div>
        </section>
    );
}
