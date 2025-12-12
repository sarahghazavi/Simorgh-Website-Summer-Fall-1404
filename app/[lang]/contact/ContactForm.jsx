"use client";

import Link from "next/link";
import { useState } from "react";

export default function ContactForm({ T, homeHref, isRTL }) {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);

    async function onSubmit(e) {
        e.preventDefault();
        const form = e.currentTarget;

        setLoading(true);
        setStatus(null);

        const data = Object.fromEntries(new FormData(form));

        try {
            const base = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

            const res = await fetch(`${base}/api/contact-messages/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    phone: data.phone || "",
                    subject: data.subject || "",
                    message: data.message,
                }),
            });

            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err?.detail || "Failed to send");
            }

            setStatus({ type: "success", msg: T.formSuccessMessage });
            form.reset();
        } catch (err) {
            console.error(err);
            setStatus({ type: "error", msg: T.formErrorMessage });
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <div dir={isRTL ? "rtl" : "ltr"} className="h-full">
                {status && (
                    <div
                        className={`mb-4 rounded-xl px-4 py-3 text-sm ${status.type === "success"
                            ? "bg-primary-50 text-primary-800"
                            : "bg-accent-50 text-accent-800"
                            }`}
                    >
                        {status.msg}
                    </div>
                )}

                <form onSubmit={onSubmit} className="flex flex-col gap-4 h-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
                        <div>
                            <label className="block text-sm text-text mb-5">{T.fullNameLabel}</label>
                            <input
                                name="name"
                                type="text"
                                required
                                className="w-full rounded-xl px-3 py-2 outline-none border
                            border-navbar-bg/40 bg-white/90 focus:ring-2 focus:ring-navbar-bg/40"
                                placeholder={T.fullNamePlaceholder}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-text mb-5">{T.emailLabel}</label>
                            <input
                                name="email"
                                type="email"
                                dir="ltr"
                                required
                                className="w-full rounded-xl px-3 py-2 outline-none border border-navbar-bg/40
                            bg-white/90 focus:ring-2 focus:ring-navbar-bg/40"
                                placeholder={T.emailPlaceholder}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
                        <div>
                            <label className="block text-sm text-text mb-5">{T.phoneLabel}</label>
                            <input
                                name="phone"
                                type="tel"
                                dir="ltr"
                                className="w-full rounded-xl px-3 py-2 outline-none border border-navbar-bg/40
                            bg-white/90 focus:ring-2 focus:ring-navbar-bg/40"
                                placeholder={T.phonePlaceholder}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-text mb-5">{T.subjectLabel}</label>
                            <input
                                name="subject"
                                type="text"
                                className="w-full rounded-xl px-3 py-2 outline-none border border-navbar-bg/40
                            bg-white/90 focus:ring-2 focus:ring-navbar-bg/40"
                                placeholder={T.subjectPlaceholder}
                            />
                        </div>
                    </div>

                    <div className="flex-1 min-h-0 flex flex-col">
                        <label className="block text-sm text-text mb-5">{T.messageLabel}</label>
                        <textarea
                            name="message"
                            rows={5}
                            required
                            className="w-full rounded-xl px-3 py-2 outline-none border border-navbar-bg/40
                        bg-white/90 focus:ring-2 focus:ring-navbar-bg/40 resize-none flex-1 min-h-0"
                            placeholder={T.messagePlaceholder}
                        />
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-4">
                        <Link href={homeHref} className="btn-frame btn-dark">
                            {T.backToHome}
                        </Link>
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-frame btn-accent disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? T.sendingLabel : T.submitLabel}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
