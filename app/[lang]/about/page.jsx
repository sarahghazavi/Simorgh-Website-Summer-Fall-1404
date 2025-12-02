import Link from "next/link";
import { redirect } from "next/navigation";
import TeamCard from "@components/TeamCard";
import { buildUrl } from "@/lib/i18n";

export const metadata = {
    title: "توسعه مواد پیشرفته سیمرغ | درباره ما",
};

const SUPPORTED_LANGS = ["fa", "en", "tr"];

const ABOUT_TEXT = {
    fa: {
        heroTitle: "درباره‌ی سیمرغ",
        heroText:
            "توسعه مواد پیشرفته سیمرغ ثمره‌ی همکاری استادان و مدیران باسابقه در حوزه‌های نفت، گاز، پتروشیمی، فولاد و خودروسازی است. با اتکا به تجربه‌های عمیق مدیریتی و تحقیق و توسعه، امروز تمرکز ما بر ارتقای کیفیت کاتالیست‌های خودرویی، افزایش بهره‌وری تولید و همکاری نزدیک با خودروسازان بزرگ کشور است.",
        highlights: [
            {
                title: "تاسیس بر پایه اجماع نخبگان",
                desc: "همکاری متخصصان با سابقه در نفت، گاز، پتروشیمی، فولاد و خودروسازی",
            },
            {
                title: "رهبران علمی و صنعتی",
                desc: "حضور اساتید و مدیران نام‌آشنا با دهه‌ها تجربه و مدیریت R&D",
            },
            {
                title: "ظرفیت و همکاری خودرویی",
                desc: "تولید ۴۵۰٬۰۰۰ کاتالیست خودرو در سال و همکاری با خودروسازان بزرگ",
            },
        ],
        introTitle: "معرفی شرکت",
        teamTitle: "تیم ما",
        ctaTitle: "آماده شروع همکاری هستید؟",
        ctaText:
            "برای پروژه‌های سفارشی، انتقال فناوری یا مشاوره‌ی فنی با ما در ارتباط باشید.",
        ctaButton: "تماس تلفنی",
    },
    en: {
        heroTitle: "About Simurgh",
        heroText:
            "Simurgh Advanced Materials has been founded through the collaboration of experienced professors and managers in the oil, gas, petrochemical, steel, and automotive industries. Leveraging deep managerial and R&D experience, our current focus is on improving automotive catalysts, increasing production efficiency, and working closely with major car manufacturers.",
        highlights: [
            {
                title: "Founded by leading experts",
                desc: "Collaboration of senior experts in oil, gas, petrochemical, steel, and automotive sectors",
            },
            {
                title: "Scientific and industrial leadership",
                desc: "Professors and industry leaders with decades of R&D and management experience",
            },
            {
                title: "Automotive catalyst capacity",
                desc: "Annual capacity of 450,000 automotive catalysts and cooperation with major OEMs",
            },
        ],
        introTitle: "Company overview",
        teamTitle: "Our team",
        ctaTitle: "Ready to start a collaboration?",
        ctaText:
            "For custom projects, technology transfer, or technical consulting, get in touch with us.",
        ctaButton: "Call us",
    },
    tr: {
        heroTitle: "Simurgh Hakkında",
        heroText:
            "Simurgh İleri Malzemeler, petrol, gaz, petrokimya, çelik ve otomotiv sektörlerinde deneyimli akademisyenler ve yöneticilerin iş birliğiyle kurulmuştur. Derin yönetim ve Ar-Ge tecrübesine dayanarak, bugün odağımız otomotiv katalizörlerinin iyileştirilmesi, üretim verimliliğinin artırılması ve büyük otomotiv üreticileriyle yakın çalışmaktır.",
        highlights: [
            {
                title: "Uzmanların ortak vizyonu",
                desc: "Petrol, gaz, petrokimya, çelik ve otomotiv alanlarında deneyimli uzmanların iş birliği",
            },
            {
                title: "Bilimsel ve endüstriyel liderlik",
                desc: "On yıllarca Ar-Ge ve yönetim tecrübesine sahip akademisyenler ve yöneticiler",
            },
            {
                title: "Otomotiv katalizörü kapasitesi",
                desc: "Yıllık 450.000 otomotiv katalizörü üretim kapasitesi ve büyük üreticilerle işbirliği",
            },
        ],
        introTitle: "Şirket tanıtımı",
        teamTitle: "Ekibimiz",
        ctaTitle: "İşbirliğine hazır mısınız?",
        ctaText:
            "Özel projeler, teknoloji transferi veya teknik danışmanlık için bizimle iletişime geçin.",
        ctaButton: "Telefon ile arayın",
    },
};

async function getTeam(lang) {
    const API = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${API}/api/team/?lang=${lang}`, { cache: "force-cache" });
    if (!res.ok) throw new Error("Team fetch failed");
    return res.json();
}

export default async function About({ params }) {
    const lang = params.lang;

    if (!SUPPORTED_LANGS.includes(lang)) redirect("/fa");

    const productsHref = buildUrl(lang, "/products");
    const contactHref = buildUrl(lang, "/contact");
    const team = await getTeam(lang);
    const isRTL = lang === "fa";
    const T = ABOUT_TEXT[lang] || ABOUT_TEXT.fa;

    return (
        <main
            className="mx-auto w-[95%] py-8"
            dir={isRTL ? "rtl" : "ltr"}
            lang={lang}
        >
            {/* Hero */}
            <section className="mt-10 mb-10">
                <div className="glass-surface">
                    <div className="soft-shine" />
                    <div className="glass-ring" />
                    <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 p-10">
                        <div>
                            <h1 className="mb-3 text-[36px] md:text-[46px] font-extrabold leading-[1.2] text-heading">
                                {T.heroTitle}
                            </h1>

                            <p className="text-text/85 leading-8 text-justify">
                                {T.heroText}
                            </p>
                            <div className="mt-5 flex flex-wrap items-center gap-3">
                                <Link href={productsHref} className="btn-frame btn-dark">
                                    {lang === "fa"
                                        ? "مشاهده محصولات"
                                        : lang === "en"
                                            ? "View products"
                                            : "Ürünleri görüntüle"}
                                </Link>
                                <Link href={contactHref} className="btn-frame btn-accent">
                                    {lang === "fa"
                                        ? "ارتباط با ما"
                                        : lang === "en"
                                            ? "Contact us"
                                            : "Bizimle iletişime geçin"}
                                </Link>
                            </div>
                        </div>

                        {/* Highlights */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-2">
                            {T.highlights.map((h) => (
                                <div
                                    key={h.title}
                                    className="rounded-xl border border-white/30 bg-white/70 p-4
                                    text-text/95 shadow-md backdrop-blur-md"
                                >
                                    <div
                                        className="mb-2 inline-flex h-9 w-9
                                        items-center justify-center rounded-full
                                        bg-icon-bg/10 text-icon-text"
                                    >
                                        {/* Icon mapping preserved from your original code */}
                                        {h.title === ABOUT_TEXT.fa.highlights[0].title ||
                                            h.title === ABOUT_TEXT.en.highlights[0].title ||
                                            h.title === ABOUT_TEXT.tr.highlights[0].title ? (
                                            <svg
                                                width="26"
                                                height="26"
                                                viewBox="0 -1 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M3 9l9-4 9 4-9 4-9-4Z"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinejoin="round"
                                                />
                                                <path
                                                    d="M7 11v3c0 1.1 2.7 2 5 2s5-.9 5-2v-3"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                />
                                                <path
                                                    d="M16.5 5.5l.4.9.9.4-.9.4-.4.9-.4-.9-.9-.4.9-.4.4-.9Z"
                                                    fill="currentColor"
                                                />
                                            </svg>
                                        ) : h.title === ABOUT_TEXT.fa.highlights[1].title ||
                                            h.title === ABOUT_TEXT.en.highlights[1].title ||
                                            h.title === ABOUT_TEXT.tr.highlights[1].title ? (
                                            <svg
                                                width="22"
                                                height="22"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <circle
                                                    cx="12"
                                                    cy="7.5"
                                                    r="3.5"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                />
                                                <path
                                                    d="M5 20a7 7 0 0 1 14 0"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                width="27"
                                                height="27"
                                                viewBox="0 2 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M5 14l2-5h10l2 5v3H5v-3Z"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinejoin="round"
                                                />
                                                <circle
                                                    cx="8"
                                                    cy="17"
                                                    r="1.5"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                />
                                                <circle
                                                    cx="16"
                                                    cy="17"
                                                    r="1.5"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                />
                                            </svg>
                                        )}
                                    </div>
                                    <div className="font-semibold text-heading">{h.title}</div>
                                    <div className="text-sm text-text/80 mt-1">{h.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="mt-10 mb-10">
                <div className="glass-surface p-10">
                    <div className="soft-shine" />
                    <div className="glass-ring" />
                    <h2 className="mb-4 text-2xl font-bold text-heading">
                        {T.introTitle}
                    </h2>
                    <div className="text-justify leading-8 text-text/85 space-y-4">
                        {/* body paragraphs remain your original Persian text for now */}
                        <p>
                            شرکت توسعه مواد پیشرفته سیمرغ با اجماع و هم‌فکری جمعی از نخبگان
                            برجسته صنعت کاتالیست کشور تاسیس گردیده است. این شرکت حاصل همکاری
                            گروهی از متخصصان و مدیران باسابقه در حوزه‌های نفت، گاز، پتروشیمی،
                            فولاد و خودروسازی است که هر یک نقش مهمی در توسعه صنعت کاتالیست
                            ایران ایفا کرده‌اند.
                        </p>
                        <p>
                            در میان بنیان‌گذاران این مجموعه، نام دکتر مهران رضایی به عنوان
                            دانشمند برجسته و استاد تمام دانشگاه علم و صنعت و از چهره‌های
                            شناخته‌شده جهانی در حوزه کاتالیست به چشم می‌خورد که بیش از ۲۰ سال
                            سابقه مدیریت در بخش تحقیق و توسعه شرکت سرو را داراست. همچنین مهندس
                            امیر هومن کریمی وثیق، مدیرعامل سابق شرکت سرو ـ اولین و بزرگ‌ترین
                            شرکت تولیدکننده کاتالیست در صنایع نفت، گاز، پتروشیمی و فولاد کشور
                            ـ با بیش از ۳۰ سال تجربه در حوزه تولید کاتالیست‌های صنعتی و
                            خودرویی و همچنین صنایع لوازم خانگی، از ارکان اصلی شکل‌گیری این
                            شرکت است.
                        </p>
                        <p>
                            از دیگر اعضای مؤسس می‌توان به مهندس ملیحه باقری با ۱۰ سال سابقه در
                            صنعت خودروسازی و ۱۵ سال فعالیت به عنوان معاون طرح و برنامه شرکت
                            سرو در حوزه نفت و گاز اشاره کرد. همچنین مهندس علیرضا گلدار، با ۳۰
                            سال سابقه در تولید مبدل‌های کاتالیستی خودرو و سیستم‌های اگزوز و
                            مدیرعامل شرکت آریا پاک مبدل، به عنوان یکی از پایه‌گذاران فنی این
                            مجموعه حضور دارد.
                        </p>
                        <p>
                            در کنار این افراد، دکتر قاسم کساییان نیز با ۸ سال سابقه فعالیت در
                            واحد تحقیقات نفت و گاز شرکت سرو و ۷ سال تجربه در تولید مواد
                            شیمیایی، چسب و رزین به عنوان یکی از ارکان علمی و فنی شرکت
                            نقش‌آفرین است.
                        </p>
                        <p>
                            این تیم نخبه و با‌تجربه با هدف ارتقای سطح کیفی کاتالیست‌های
                            خودرویی، کاهش هزینه‌های تولید، و یکسان‌سازی استاندارد محصولات در
                            همکاری با خودروسازان بزرگ کشور از جمله ایران‌خودرو، سایپا،
                            کرمان‌خودرو و مدیران‌خودرو گرد هم آمده‌اند. ظرفیت فعلی تولید شرکت
                            ۴۵۰٬۰۰۰ قطعه کاتالیست خودرو در سال است و همکاری‌های صنعتی آن با
                            خودروسازان کشور آغاز شده است.
                        </p>
                        <p>
                            در برنامه‌های آتی، شرکت کاتالیست رضایی قصد دارد طی دو سال آینده
                            فعالیت خود را به صنایع پتروشیمی، پالایشگاه و فولاد گسترش دهد. با
                            توجه به پیشینه درخشان موسسان و تجارب ارزشمند آنان در صنایع مرتبط،
                            انتظار می‌رود این مجموعه بتواند افق‌های نوینی در توسعه فناوری‌های
                            بومی کاتالیست و ارتقای کیفیت صنعتی کشور بگشاید.
                        </p>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="mt-20">
                <h2 className="text-2xl font-bold text-heading mb-7">
                    {T.teamTitle}
                </h2>
                <div className="grid grid-cols-2 gap-7 sm:grid-cols-3 md:grid-cols-4">
                    {team.map((m) => (
                        <TeamCard
                            key={m.name}
                            name={m.name}
                            role={m.role}
                            image={m.image}
                            isLead={m.isLead}
                        />
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="mt-20">
                <div
                    className="glass-surface p-6 gap-4 flex flex-col
                items-center justify-between text-center md:flex-row md:text-right"
                >
                    <div className="glass-ring" />
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold text-heading">{T.ctaTitle}</h3>
                        <p className="mt-1 text-text/90">{T.ctaText}</p>
                    </div>
                    <Link href={contactHref} className="btn-frame btn-accent">
                        {T.ctaButton}
                    </Link>
                </div>
            </section>
        </main>
    );
}