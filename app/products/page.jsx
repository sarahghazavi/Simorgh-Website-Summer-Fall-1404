import products from "@/content/productsfa.json";
import ProductCard from "@/components/ProductCard";

export const metadata = { title: "تولید مواد پیشرفته سیمرغ | محصولات" };

export default function Products() {
  return (
    <section className="mx-auto w-[95%] py-8" dir="rtl" lang="fa">
      <h1 className="mb-10 text-2xl font-bold text-heading">محصولات</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  );
}
