"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getLangFromPath, buildUrl, } from "@/lib/i18n";
import { fetchUiStrings } from "@/lib/uiClient";

export default function ProductCard({
  slug,
  title,
  explanation,
  price,
  image,
}) {
  const pathname = usePathname() || "/";
  const lang = getLangFromPath(pathname);
  const isRTL = lang === "fa";

  const [labels, setLabels] = useState({});

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const map = await fetchUiStrings(lang, "product_card");
      if (!cancelled) setLabels(map);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const formatPrice = (value) => {
    if (value == null) return "";
    const num = Number(value);
    if (Number.isNaN(num)) return "";
    if (lang === "fa") return num.toLocaleString("fa-IR");
    return num.toLocaleString("en-US");
  };

  return (
    <div
      className="relative overflow-hidden rounded-3xl
      border border-white/50 bg-white/40 backdrop-blur-xl backdrop-saturate-150
      shadow-[0_8px_30px_-10px_rgba(0,0,0,0.4)]
      hover:shadow-[0_12px_45px_-10px_rgba(0,0,0,0.55)]
      hover:scale-[1.02] hover:bg-white/55 group
      transition-all duration-300"
      dir={isRTL ? "rtl" : "ltr"}
      lang={lang}
    >
      <div className="glass-ring" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col">
        {/* Image */}
        <div
          className="relative aspect-[16/9] w-full flex items-center justify-center
          overflow-hidden rounded-t-3xl bg-white/20"
        >
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-contain transition-transform
              duration-300 group-hover:scale-105"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center text-icon-text/60">
              {labels.noImage}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col justify-between p-6 flex-1">
          <div>
            {/* Title */}
            <Link
              href={buildUrl(lang, `/products/${slug}`)}
              className="block mb-3 text-lg font-bold text-heading
              hover:text-heading-hover transition-colors duration-300"
            >
              {title}
            </Link>

            {/* Explanation */}
            {explanation && (
              <p className="text-text/80 text-sm leading-relaxed line-clamp-2">
                {explanation}
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="mt-5 flex items-center justify-between text-sm">
            {price != null && (
              <div className="text-text/70">
                {labels.priceLabel}:{" "}
                <span className="font-semibold text-heading">
                  {formatPrice(price)}
                </span>{" "}
                {labels.currency}
              </div>
            )}

            <Link
              href={buildUrl(lang, `/products/${slug}`)}
              className="inline-flex items-center gap-1 text-btn-accent-bg
              hover:text-btn-accent-bg-hover transition-all duration-300 group"
            >
              <span
                className="border-b border-transparent group-hover:border-current
                transition-all duration-300"
              >
                {labels.viewLabel}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
