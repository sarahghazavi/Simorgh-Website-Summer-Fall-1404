"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getLangFromPath, buildUrl, } from "@/lib/i18n";
import { fetchUiStrings } from "@/lib/uiClient";

export default function TeamCard({
  name,
  role,
  image,
  isLead = false
}) {
  const pathname = usePathname() || "/";
  const lang = getLangFromPath(pathname);
  const isRTL = lang === "fa";

  const [labels, setLabels] = useState({});

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const map = await fetchUiStrings(lang, "team_card");
      if (!cancelled) setLabels(map);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  return (
    <article
      className={`group relative flex flex-col items-center rounded-2xl overflow-hidden 
      bg-white/80 backdrop-blur-md border border-white/40 shadow-md
      hover:-translate-y-1 hover:shadow-lg
      transition-all duration-300 ${isLead
          ? "bg-gradient-to-b from-profile-bg-lead/80 to-white/90 shadow-profile-shadow-lead/50"
          : ""
        }`}
      dir={isRTL ? "rtl" : "ltr"}
      lang={lang}
    >
      {/* Image */}
      <div className="relative w-full aspect-square">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover object-top group-hover:scale-105
            transition-transform duration-300"
            sizes="(min-width:1024px) 250px, (min-width:640px) 33vw, 100vw"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-image-bg text-sm">
            {labels.noImage}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="w-full p-4 text-center">
        <h3
          className={`text-lg font-semibold ${isLead ? "text-profile-text-lead" : "text-profile-text"}`}
        >
          {name}
        </h3>
        {role && (
          <p className="mt-1 text-sm text-profile-text/50 line-clamp-2">
            {role}
          </p>
        )}
      </div>
    </article>
  );
}
