import Image from "next/image";
import { redirect } from "next/navigation";
import { fetchUiStrings } from "@/lib/uiClient";

export async function generateMetadata({ params }) {
    const lang = params?.lang || "fa";
    const metadata = await fetchUiStrings(lang, "metadata");
    return { title: metadata.title + " | " + metadata.devices };
}

const SUPPORTED_LANGS = ["fa", "en", "tr"];

async function getDevices(lang) {
    const API = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${API}/api/devices/?lang=${lang}`, {
        cache: "force-cache",
    });
    if (!res.ok) throw new Error("Devices fetch failed");
    return res.json();
}

async function getDevicesStrings(lang) {
    return fetchUiStrings(lang, "devices");
}

export default async function Devices({ params }) {
    const lang = params.lang;

    if (!SUPPORTED_LANGS.includes(lang)) redirect("/fa");

    const [devices, T] = await Promise.all([getDevices(lang), getDevicesStrings(lang),]);

    const isRTL = lang === "fa";

    return (
        <main
            className="mx-auto w-[95%] py-8"
            dir={isRTL ? "rtl" : "ltr"}
            lang={lang}
        >
            {/* Hero */}
            <section className="mt-10 mb-10">
                <div className="glass-surface p-10">
                    <div className="soft-shine" />
                    <div className="glass-ring" />
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-heading mb-4">
                        {T.heroTitle}
                    </h1>
                    <p className="text-justify leading-8 text-text">
                        {T.heroText}
                    </p>
                </div>
            </section>

            {/* Devices */}
            <section className="mt-10 mb-10 space-y-12">
                {devices.map((d) => {
                    const title = d.translation?.title ?? "";
                    const summary = d.translation?.description ?? "";
                    const image = d.image_url ?? "";

                    return (
                        <article key={d.id} className="glass-surface p-10">
                            <div className="soft-shine" />
                            <div className="glass-ring" />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                                {/* Image */}
                                <div className="order-1 md:order-2 glass-surface">
                                    <div
                                        className="relative h-56 sm:h-64 md:w-full min-h-[240px]
                                        rounded-xl overflow-hidden"
                                    >
                                        {image ? (
                                            <Image
                                                src={image}
                                                alt={title}
                                                fill
                                                sizes="(min-width:1024px) 50vw, 100vw"
                                                className="object-contain object-center"
                                                priority={d.id === 1}
                                            />
                                        ) : (
                                            <div className="absolute inset-0 grid place-items-center text-image-bg">
                                                {T.noImage}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Text */}
                                <div className="order-2 md:order-1 glass-surface p-10">
                                    <h2 className="text-xl font-bold text-heading mb-4">
                                        {title}
                                    </h2>
                                    {summary && (
                                        <p className="text-text leading-8 mb-3 text-justify">
                                            {summary}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </article>
                    )
                })}
            </section>

            {/* Summary */}
            <section className="mt-10 mb-10">
                <div className="glass-surface p-10">
                    <div className="soft-shine" />
                    <div className="glass-ring" />
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-heading mb-4">
                        {T.summaryTitle}
                    </h1>
                    <p className="text-justify leading-8 text-text">
                        {T.summaryText}
                    </p>
                </div>
            </section>
        </main>
    );
}
