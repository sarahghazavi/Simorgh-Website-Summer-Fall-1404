import Link from "next/link";
import ProductCard from "@components/ProductCard";
import { redirect } from "next/navigation";
import { buildUrl } from "@/lib/i18n";

export const metadata = {
    title: "توسعه مواد پیشرفته سیمرغ | خانه",
};

const SUPPORTED_LANGS = ["fa", "en", "tr"];

const HOME_TEXT = {
    fa: {
        heroTitle: "توسعه مواد پیشرفته سیمرغ",
        heroSubtitleLine1: "از پژوهش تا محصول",
        heroSubtitleLine2:
            "طراحی، نمونه‌سازی و پیاده‌سازی راهکارهای نوآورانه در حوزه مواد پیشرفته",
        whyTitle: "چرا سیمرغ؟",
        whyBullets: [
            "پشتوانه ۲۰+ سال تجربه موسسان در پتروشیمی و فولاد",
            "استانداردهای بین‌المللی، ماشین‌آلات پیشرفته و آزمایشگاه تخصصی",
            "با شعار هوای پاک‌تر، بهره‌وری بالاتر و صنعت سبز",
            "رویکرد صادراتی و حضور در بازارهای بین‌المللی",
        ],
        introTitle: "معرفی شرکت",
        productsTitle: "محصولات",
        productsCta: "همه محصولات",
        contactCtaTitle: "آماده شروع همکاری هستید؟",
        contactCtaText: "همین حالا با ما تماس بگیرید.",
        contactButton: "تماس تلفنی",
    },
    en: {
        heroTitle: "Simurgh Advanced Materials",
        heroSubtitleLine1: "From research to product",
        heroSubtitleLine2:
            "Design, prototyping, and implementation of innovative solutions in advanced materials",
        whyTitle: "Why Simurgh?",
        whyBullets: [
            "Backed by 20+ years of experience in petrochemical and steel catalysts",
            "International standards, advanced machinery, and a specialized QC laboratory",
            "Cleaner air, higher efficiency, and a greener industry",
            "Export-oriented vision with presence in international markets",
        ],
        introTitle: "Company overview",
        productsTitle: "Products",
        productsCta: "All products",
        contactCtaTitle: "Ready to start working together?",
        contactCtaText: "Get in touch with us today.",
        contactButton: "Call us",
    },
    tr: {
        heroTitle: "Simurgh İleri Malzemeler",
        heroSubtitleLine1: "Araştırmadan ürüne",
        heroSubtitleLine2:
            "İleri malzemeler alanında yenilikçi çözümlerin tasarımı, prototiplemesi ve uygulanması",
        whyTitle: "Neden Simurgh?",
        whyBullets: [
            "Kurucuların petrokimya ve çelik katalizörlerinde 20+ yıllık tecrübesi",
            "Uluslararası standartlar, ileri makineler ve uzman kalite laboratuvarı",
            "Daha temiz hava, daha yüksek verimlilik ve daha yeşil sanayi",
            "İhracat odaklı yaklaşım ve uluslararası pazarlarda varlık",
        ],
        introTitle: "Şirket tanıtımı",
        productsTitle: "Ürünler",
        productsCta: "Tüm ürünler",
        contactCtaTitle: "İşbirliğine hazır mısınız?",
        contactCtaText: "Bugün bizimle iletişime geçin.",
        contactButton: "Telefon ile arayın",
    },
};

async function getProducts(lang) {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
    const res = await fetch(`${baseUrl}/api/products/?lang=${lang}`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
}

export default async function LangHome({ params: { lang } }) {
    if (!SUPPORTED_LANGS.includes(lang)) {
        redirect("/fa");
    }

    const products = await getProducts(lang);
    const isRTL = lang === "fa";
    const T = HOME_TEXT[lang] || HOME_TEXT.fa;
    const productsHref = buildUrl(lang, "/products");
    const contactHref = buildUrl(lang, "/contact");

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
                                    {T.whyBullets.map((t) => (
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
                            <p>
                                شرکت دانش بنیان توسعه مواد پیشرفته سیمرغ در سال ۱۴۰۳ با هدف
                                توسعه فناوری‌های نوین در تولید انواع کاتالیست‌های خودرویی و با
                                تکیه بر بیش از دو دهه تجربه موسسان خود در صنعت کاتالیست‌های
                                پتروشیمی و فولاد کشور تاسیس گردید.
                            </p>
                            <p>
                                این مجموعه با اتکا بر دانش بومی متخصصان ایرانی، بهره‌گیری از
                                جدیدترین استانداردهای بین‌المللی، ماشین آلات پیشرفته و آزمایشگاه
                                تخصصی کنترل کیفیت، ماموریت خود را در مسیر ارتقای کیفیت هوای
                                کشور، افزایش بهره‌وری موتورهای احتراقی، حرکت به‌سوی صنعت سبز و
                                پایدار و همچنین توسعه کاتالیست‌های صنایع پتروشیمی، فولاد و
                                محیط‌زیستی بنیان نهاده است.
                            </p>
                            <p>
                                در مسیر توسعه صنعتی، شرکت دانش بنیان توسعه مواد پیشرفته سیمرغ با
                                تکیه بر توان تولیدی بالا، کنترل کیفی دقیق و پایبندی به
                                استانداردهای جهانی و با توجه ویژه به تحقیقات و نوآوری، افق‌های
                                تازه‌ای از حضور در بازارهای بین‌المللی را گشوده است. این شرکت
                                صادرات محصولات خود به کشورهای منطقه و فراتر از آن را به عنوان
                                یکی از اهداف راهبردی کلیدی خود دنبال می‌کند.
                            </p>
                            <p>
                                ما باور داریم که آینده صنعت خودرو و صنایع پیشرفته ایران در گرو
                                کیفیت، دانش و تعهد است و سیمرغ، به عنوان نماد ایرانی در صنعت
                                کاتالیست کشور، خود را متعهد می‌داند تا هم‌پای فناوری‌های جهانی
                                حرکت کرده و سهمی موثر در مسیر توسعه صنعتی و صادرات محور ایران
                                ایفا نماید.
                            </p>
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
