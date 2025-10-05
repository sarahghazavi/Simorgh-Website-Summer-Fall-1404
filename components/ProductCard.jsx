import Link from "next/link";

export default function ProductCard({ slug, title, summary, price }) {
  return (
    <Link
      href={`/products/${slug}`}
      className="block rounded-2xl p-5
      border border-white/30 bg-white/70 shadow-md backdrop-blur-md transition-colors
      hover:bg-white"
    >
      <h3 className="font-semibold text-brand-950">{title}</h3>
      <p className="mt-1 text-brand-900/80">{summary}</p>
      {price ? (
        <div className="mt-2 text-sm text-brand-800/80">
          قیمت: {price.toLocaleString()} تومان
        </div>
      ) : null}
    </Link>
  );
}
