import products from "@/content/productsen.json";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Simurgh Advanced Materials | Products",
};

export default function ProductsEn() {
  return (
    <section className="mx-auto w-[95%] py-8" dir="ltr" lang="en">
      <h1 className="mb-10 text-2xl font-bold text-heading">Products</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  );
}
