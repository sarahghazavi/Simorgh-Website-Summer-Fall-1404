import products from "@/content/productsen.json";
import Image from "next/image";
import Link from "next/link";

export async function generateMetadata({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  return {
    title: product
      ? `Simurgh Advanced Materials | ${product.title}`
      : "Product not found",
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductDetailEn({ params }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return (
      <section className="mx-auto w-[95%] py-10 text-center text-text" dir="ltr" lang="en">
        <h1 className="text-2xl font-bold text-heading mb-6">Product not found</h1>
        <Link href="/products" className="btn-frame btn-light">
          Back to products
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto w-[95%] max-w-5xl py-10" dir="ltr" lang="en">
      <div
        className="relative glass-surface overflow-hidden rounded-3xl
        shadow-xl backdrop-blur-2xl p-7"
      >
        <div className="soft-shine" />
        <div className="glass-ring" />

        <div className="relative z-10 grid md:grid-cols-[1fr_1.2fr] gap-10 items-start">
          {/* Product Image */}
          <div
            className="relative mx-auto aspect-square max-w-[380px] w-full
            rounded-2xl overflow-hidden bg-neutral-500/30"
          >
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain"
              sizes="(min-width: 768px) 35vw, 100vw"
            />
            <div className="glass-ring ring-5" />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-start space-y-5 mt-10">
            <h1 className="text-2xl md:text-3xl font-bold text-heading">
              {product.title}
            </h1>

            {product.explanation && (
              <div className="border-t border-neutral-600/30 pt-4">
                <p className="text-text leading-relaxed text-base md:text-lg">
                  {product.explanation}
                </p>
              </div>
            )}

            <div className="border-t border-white/30 pt-4 text-text text-base">
              <span className="font-semibold text-heading">Price: </span>
              {Number(product.price).toLocaleString("en-US")} Toman
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t-2 border-neutral-600/30
          mt-8 mr-6 pt-6 flex justify-start"
        >
          <Link href="/en/products" className="btn-frame btn-light">
            Back to products
          </Link>
        </div>
      </div>
    </section>
  );
}
