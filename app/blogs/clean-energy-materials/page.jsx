import blogs from "@/content/blogs.json";

export async function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export default function BlogDetail({ params }) {
  const blog = blogs.find((b) => b.slug === params.slug);
  if (!blog)
    return <section className="mx-auto w-[95%] py-12">مقاله پیدا نشد.</section>;

  return (
    <section className="mx-auto w-[95%] py-8">
      <h1 className="text-2xl font-bold text-brand-950">{blog.title}</h1>
      <div className="mt-2 text-sm text-brand-700/70">{blog.date}</div>
      <p className="mt-4 text-brand-900/85 leading-8">{blog.body}</p>
    </section>
  );
}
