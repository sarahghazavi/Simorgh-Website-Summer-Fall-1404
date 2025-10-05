import Link from "next/link";
import Image from "next/image";

export default function ProductCard({
  slug,
  title,
  explanation,
  price,
  image,
}) {
  return (
    <div
      className="block rounded-2xl overflow-hidden
      border border-white/30 bg-white/70 shadow-md backdrop-blur-md
      transition-colors hover:bg-white"
      aria-label={title}
    >
      {/* Image */}
      <div
        className="relative aspect-[16/9] w-full flex items-center justify-center
        bg-brand-700/10"
      >
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-contain"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-brand-700/50">
            تصویر موجود نیست
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <div className="mb-3">
          <Link
            href={`/products/${slug}`}
            className="font-semibold text-brand-700 hover:text-brand-900
          transition-colors duration-200"
          >
            {title}
          </Link>
        </div>

        {/* Explanation */}
        {explanation && (
          <p className="text-brand-900/90 line-clamp-2 mb-3">{explanation}</p>
        )}

        {/* Price & Read More */}
        <div className="flex items-center justify-between">
          {price != null && (
            <div className="text-sm text-brand-800/80">
              قیمت: {Number(price).toLocaleString("fa-IR")} تومان
            </div>
          )}

          <Link
            href={`/products/${slug}`}
            className="inline-flex items-center gap-1 text-brand-900/50
            hover:text-brand-950/70 transition-all duration-200 group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              className="transition-transform duration-200 group-hover:-translate-x-1"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span
              className="border-b border-transparent
              group-hover:border-current transition-all duration-200"
            >
              مشاهده محصول{" "}
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
