import Link from "next/link";
import products from "@/content/productsen.json";
import ProductCard from "@components/ProductCard";

export const metadata = {
  title: "Simurgh Advanced Materials | Home",
};

export default function HomeEn() {
  return (
    <main className="mx-auto w-[95%] py-8" dir="ltr" lang="en">
      {/* Name & Introduction */}
      <section className="mt-10 mb-10">
        <div className="glass-surface">
          <div className="soft-shine" />
          <div className="glass-ring" />

          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 p-10">
            <div>
              <h1
                className="mb-5 text-[36px] font-extrabold leading-[1.2]
                text-heading md:text-[42px]"
              >
                Simurgh Advanced Materials
              </h1>
              <p className="mb-9 text-text">
                From research to product
                <br />
                Design, development and implementation of innovative solutions
                in advanced materials.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link href="/en/products" className="btn-frame btn-dark">
                  View products
                </Link>
                <Link href="/en/contact" className="btn-frame btn-accent">
                  Contact us
                </Link>
              </div>
            </div>

            {/* Hero Card */}
            <div className="ms-auto flex w-full items-center justify-center pt-10">
              <div>
                <h3 className="mb-2 font-semibold text-heading">Why Simurgh?</h3>
                <ul className="space-y-2 text-text">
                  {[
                    "Backed by 20+ years of experience of the founders in petrochemical and steel catalysts",
                    "International standards, advanced equipment and dedicated QC laboratory",
                    "Aiming for cleaner air, higher efficiency and a greener industry",
                    "Export-oriented mindset and presence in regional and global markets",
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span
                        className="grid h-6 w-6 place-items-center rounded-full
                        bg-icon-bg/10 text-icon-text"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M20 6 9 17l-5-5"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mt-10 mb-10">
        <div className="glass-surface">
          <div className="soft-shine" />
          <div className="glass-ring" />
          <div className="relative z-10 gap-8 p-10">
            <h2 className="mb-4 text-2xl font-bold text-heading">Company overview</h2>
            <div className="text-justify text-text text-pretty">
              <p>
                Simurgh Advanced Materials Development is a knowledge-based
                company founded in 2024 with the aim of developing advanced
                technologies for the production of automotive catalysts, drawing
                on more than two decades of its founders&apos; experience in
                petrochemical and steel catalyst industries.
              </p>
              <p>
                Relying on local expertise, international standards, advanced
                equipment and a dedicated quality control laboratory, the
                company&apos;s mission is to improve air quality, increase the
                efficiency of combustion engines, move towards a greener and
                more sustainable industry, and develop catalysts for
                petrochemical, steel and environmental applications.
              </p>
              <p>
                With strong manufacturing capabilities, rigorous quality
                control, commitment to global standards and a clear focus on
                research and innovation, Simurgh is opening new horizons for
                international presence. Exporting its products to regional and
                global markets is one of the company&apos;s key strategic goals.
              </p>
              <p>
                We believe that the future of Iran&apos;s automotive and
                advanced industries depends on quality, knowledge and
                commitment. As an Iranian brand in the catalyst industry,
                Simurgh is committed to keeping pace with global technologies
                and playing an effective role in export-oriented industrial
                development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-heading">Products</h2>
          <Link href="/en/products" className="btn-frame btn-light">
            All products
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {products.slice(0, 3).map((p) => (
            <ProductCard
              key={p.slug}
              slug={p.slug}
              title={p.title}
              explanation={p.explanation}
              price={p.price}
              image={p.image}
            />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mt-10">
        <div className="glass-surface">
          <div className="soft-shine" />
          <div className="glass-ring" />
          <div
            className="relative flex flex-col items-center justify-between z-10 gap-4 p-10
            text-center md:flex-row md:text-left"
          >
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-heading">
                Ready to start working together?
              </h3>
              <p className="mt-6 text-text">Get in touch with us for collaboration or custom projects.</p>
            </div>
            <Link href="/en/contact" className="btn-frame btn-dark mt-10">
              Call us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
