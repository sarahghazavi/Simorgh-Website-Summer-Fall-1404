import Link from "next/link";
import { redirect } from "next/navigation";
import TeamCard from "@components/TeamCard";
import { buildUrl } from "@/lib/i18n";
import { fetchUiStrings } from "@/lib/uiClient";

export async function generateMetadata({ params }) {
    const lang = params?.lang || "fa";
    const metadata = await fetchUiStrings(lang, "metadata");
    return { title: metadata.title + " | " + metadata.about };
}

const SUPPORTED_LANGS = ["fa", "en", "tr"];

async function getTeam(lang) {
    const API = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${API}/api/team/?lang=${lang}`, {
        cache: "force-cache",
    });
    if (!res.ok) throw new Error("Team fetch failed");
    return res.json();
}

async function getAboutStrings(lang) {
    return fetchUiStrings(lang, "about");
}

export default async function About({ params }) {
    const lang = params.lang;

    if (!SUPPORTED_LANGS.includes(lang)) redirect("/fa");

    const [team, T] = await Promise.all([getTeam(lang), getAboutStrings(lang)]);

    const productsHref = buildUrl(lang, "/products");
    const contactHref = buildUrl(lang, "/contact");
    const isRTL = lang === "fa";
    const highlights = [
        {
            title: T.highlightsTitle1,
            desc: T.highlightsDesc1,
            iconIndex: 1,
        },
        {
            title: T.highlightsTitle2,
            desc: T.highlightsDesc2,
            iconIndex: 2,
        },
        {
            title: T.highlightsTitle3,
            desc: T.highlightsDesc3,
            iconIndex: 3,
        },
    ].filter((h) => h.title && h.desc);

    const introParagraphs = [
        T.introP1,
        T.introP2,
        T.introP3,
        T.introP4,
        T.introP5,
        T.introP6,
    ].filter(Boolean);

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
                                    {T.heroProductsButton}
                                </Link>
                                <Link href={contactHref} className="btn-frame btn-accent">
                                    {T.heroContactButton}
                                </Link>
                            </div>
                        </div>

                        {/* Highlights */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-2">
                            {highlights.map((h) => (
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
                                        {h.iconIndex === 1 ? (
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
                                        ) : h.iconIndex === 2 ? (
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
                        {introParagraphs.map((p) => (
                            <p key={p}>{p}</p>
                        ))}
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
                            key={m.id}
                            name={m.translation?.full_name ?? m.slug}
                            role={m.translation?.role ?? ""}
                            image={m.image_url || ""}
                            isLead={Boolean(m.is_lead)}
                        />
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="mt-20">
                <div
                    className={`glass-surface p-6 flex flex-col gap-4 items-center text-center
                    md:flex-row md:items-center md:gap-8
                    ${isRTL ? "md:text-right" : "md:text-left"}`}
                >
                    <div className="glass-ring" />
                    <div className="flex-1 space-y-3">
                        <h3 className="text-xl font-bold text-heading">{T.ctaTitle}</h3>
                        <p className="mt-1 text-text/90">{T.ctaText}</p>
                    </div>
                    <Link href={contactHref} className="md:ms-auto btn-frame btn-accent">
                        {T.ctaButton}
                    </Link>
                </div>
            </section>
        </main>
    );
}