import Link from "next/link";
import { redirect } from "next/navigation";
import { buildUrl } from "@/lib/i18n";
import { fetchUiStrings } from "@/lib/uiClient";
import ContactForm from "./ContactForm";

export async function generateMetadata({ params }) {
    const lang = params?.lang || "fa";
    const metadata = await fetchUiStrings(lang, "metadata");
    return { title: metadata.title + " | " + metadata.contact };
}

const SUPPORTED_LANGS = ["fa", "en", "tr"];

async function getContactStrings(lang) {
    return fetchUiStrings(lang, "contact");
}

export default async function Contact({ params }) {
    const lang = params.lang;

    if (!SUPPORTED_LANGS.includes(lang)) redirect("/fa");

    const isRTL = lang === "fa";

    const T = await getContactStrings(lang);

    const homeHref = buildUrl(lang, "/");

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

                    <div className="relative p-10">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold text-heading mb-3">
                                {T.heroTitle}
                            </h1>
                            <p className="text-text/80">{T.heroText}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="mt-10 mb-10 grid grid-cols-1 gap-6 md:grid-cols-2 items-stretch">
                {/* Contact Info */}
                <aside className="glass-surface p-10 h-full flex flex-col">
                    <div className="soft-shine" />
                    <div className="glass-ring" />

                    <h2 className="text-xl font-semibold text-heading mb-7">{T.detailsTitle}</h2>

                    <ul className="space-y-8 text-text">
                        {/* Phone */}
                        <li className="flex items-center gap-3">
                            <div
                                className="grid h-10 w-10 place-items-center rounded-full
                                text-icon-text bg-navbar-icon-bg/90 shadow-md"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M22 16.92v2a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.1 3.9 2 2 0 0 1 4.11 2h2a20 20 0 0 0 .57 2.61 2 2 0 0 1-.45 2.11L7 9a16 16 0 0 0 6 6l.56-1.23a2 2 0 0 1 2.11-.45c.84.26 1.71.45 2.61.57A2 2 0 0 1 22 16.92Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <div className="font-medium mb-2 px-2">{T.phoneLabel}</div>
                                <a
                                    href={`tel:${T.phone1}`}
                                    className="footer-link px-2 text-text inline-block ml-3"
                                >
                                    {T.phone1}
                                </a>
                                <a
                                    href={`tel:${T.phone2}`}
                                    className="footer-link px-2 text-text inline-block"
                                >
                                    {T.phone2}
                                </a>
                            </div>
                        </li>

                        {/* Email */}
                        <li className="flex items-center gap-3">
                            <div
                                className="grid h-10 w-10 place-items-center rounded-full
                                text-icon-text bg-navbar-icon-bg/90 shadow-md"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    />
                                    <path
                                        d="m22 6-10 7L2 6"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <div className="font-medium mb-2 px-2">{T.emailLabel}</div>
                                <a
                                    href={`mailto:${T.email}`}
                                    className="footer-link px-2 text-text inline-block"
                                >
                                    {T.email}
                                </a>
                            </div>
                        </li>

                        {/* Address */}
                        <li className="flex items-center gap-3">
                            <div
                                className="grid h-10 w-10 place-items-center rounded-full
                                text-icon-text bg-navbar-icon-bg/90 shadow-md"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M12 21s-8-7.58-8-12a8 8 0 0 1 16 0c0 4.42-8 12-8 12Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <circle
                                        cx="12"
                                        cy="9"
                                        r="3"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <div className="font-medium mb-2 px-2">{T.addressLabel}</div>
                                <span className="px-2 text-text block text-justify">{T.address}</span>
                            </div>
                        </li>

                        {/* Address Factory */}
                        <li className="flex items-center gap-3">
                            <div
                                className="grid h-10 w-10 place-items-center rounded-full
                                text-icon-text bg-navbar-icon-bg/90 shadow-md"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M12 21s-8-7.58-8-12a8 8 0 0 1 16 0c0 4.42-8 12-8 12Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <circle
                                        cx="12"
                                        cy="9"
                                        r="3"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <div className="font-medium mb-2 px-2">{T.factoryAddressLabel}</div>
                                <span className="px-2 text-text block text-justify">
                                    {T.factoryAddress}
                                    <br />
                                    {T.postalCodeLabel} {T.postalCode}
                                </span>
                            </div>
                        </li>

                        {/* Hours */}
                        <li className="flex items-center gap-3">
                            <div
                                className="grid h-10 w-10 place-items-center rounded-full
                                text-icon-text bg-navbar-icon-bg/90 shadow-md"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                    <circle
                                        cx="12"
                                        cy="12"
                                        r="9"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    />
                                    <path
                                        d="M12 7v5l3 2"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                            <div className="flex-1">
                                <div className="font-medium mb-2 px-2">{T.hoursLabel}</div>
                                <span className="px-2 text-text block">{T.hoursValue}</span>
                            </div>
                        </li>
                    </ul>

                    {/* Quick Actions */}
                    <div className="mt-6 flex items-center justify-center gap-4">
                        <a href={`tel:${T.phone1}`} className="btn-frame btn-dark">
                            {T.callButton}
                        </a>
                        <a href={`mailto:${T.email}`} className="btn-frame btn-accent">
                            {T.emailButton}
                        </a>
                    </div>
                </aside>

                {/* Form */}
                <section className="mb-10 h-full">
                    <div className="glass-surface p-10 h-full flex flex-col">
                        <div className="soft-shine" />
                        <div className="glass-ring" />
                        <h2 className="text-xl font-semibold text-heading mb-7">{T.formTitle}</h2>
                        <ContactForm lang={lang} isRTL={isRTL} T={T} homeHref={homeHref} />
                    </div>
                </section>
            </section>

            {/* Map */}
            <section className="mt-10 mb-10">
                <div className="glass-surface">
                    <div className="soft-shine" />
                    <div className="glass-ring" />
                    <div className="aspect-[16/9]">
                        <iframe
                            title="map"
                            className="w-full h-full"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            src={T.mapEmbedUrl}
                        />
                    </div>
                </div>
            </section>
        </main>
    );
}
