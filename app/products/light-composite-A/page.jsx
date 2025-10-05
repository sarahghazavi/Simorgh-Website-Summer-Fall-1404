import products from "@/content/products.json";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductDetail({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product)
    return <section className="mx-auto w-[95%] py-12">محصول پیدا نشد.</section>;

  return (
    <section className="mx-auto w-[95%] py-8">
      <h1 className="text-2xl font-bold text-brand-950">{product.title}</h1>
      <p className="mt-3 text-brand-900/85">{product.summary}</p>
      {product.price ? (
        <div className="mt-2 text-sm text-brand-800/80">
          قیمت: {product.price.toLocaleString()} تومان
        </div>
      ) : null}
    </section>
  );
}
