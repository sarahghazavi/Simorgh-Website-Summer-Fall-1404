import blogs from "@/content/blogs.json";
import BlogCard from "@/components/BlogCard";

export const metadata = {
  title: "توسعه مواد پیشرفته سیمرغ | مقالات و پژوهش‌ها",
};

export default function BlogsPage() {
  return (
    <section className="mx-auto w-[95%] py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-950">مقالات و پژوهش‌ها</h1>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {blogs.map((b) => (
          <BlogCard key={b.id} {...b} />
        ))}
      </div>
    </section>
  );
}
