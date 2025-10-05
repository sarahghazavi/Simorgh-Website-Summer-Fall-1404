import products from "@/content/products.json";
import ProductCard from "@/components/ProductCard";

export const metadata = { title: "تولید مواد پیشرفته سیمرغ | محصولات" };

export default function ProductsPage() {
  return (
    <section className="mx-auto w-[95%] py-8">
      <h1 className="mb-6 text-2xl font-bold text-brand-950">محصولات</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  );
}
