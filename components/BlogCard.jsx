import Link from "next/link";
import Image from "next/image";

export default function BlogCard({ slug, title, summary, date, image }) {
  const formattedDate = date
    ? new Intl.DateTimeFormat("fa-IR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(date))
    : null;

  return (
    <div
      className="block rounded-2xl overflow-hidden border
      border-white/30 bg-white/70 shadow-md backdrop-blur-md"
    >
      {/* Image */}
      <div
        className="relative aspect-[16/9] w-full flex items-center justify-center
        bg-image-bg/20"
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
          <div className="absolute inset-0 grid place-items-center text-image-bg">
            تصویر موجود نیست
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title & Date */}
        <div className="flex items-center justify-between mb-4">
          <Link
            href={`/blogs/${slug}`}
            className="font-semibold text-heading hover:text-heading-hover
            transition-all duration-300"
          >
            {title}
          </Link>
          {formattedDate && (
            <span className="text-sm text-text/50 whitespace-nowrap">
              {formattedDate}
            </span>
          )}
        </div>

        {/* Summary */}
        {summary && <p className="mb-4 text-text/90 line-clamp-2">{summary}</p>}

        {/* Read More */}
        <div>
          <Link
            href={`/blogs/${slug}`}
            className="inline-flex items-center gap-1 text-text/50
            hover:text-heading/70 transition-all duration-300 group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span
              className="border-b border-transparent
              group-hover:border-current transition-all duration-300"
            >
              بیشتر بخوانید...
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
