import terms from "@/content/terms.json";

export const metadata = {
  title: "توسعه مواد پیشرفته سیمرغ | قوانین و شرایط",
};

const faNum = new Intl.NumberFormat("fa-IR");
const cleanTitle = (t) =>
  String(t)
    .replace(/^\s*[\u06F0-\u06F9\u0660-\u0669\d]+[)\.\-–—]?\s*/, "")
    .trim();

export default function Terms() {
  const lastUpdate = new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(terms.lastUpdated || Date.now()));

  return (
    <main className="mx-auto w-[95%] py-10">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-3xl p-6 sm:p-10
        bg-white/70 backdrop-blur-md border border-white/30 shadow-lg"
      >
        <div
          className="pointer-events-none absolute -top-14 -left-14 h-52 w-52 rounded-full
          bg-blob-1/25 blur-3xl"
        />
        <div
          className="pointer-events-none absolute -bottom-14 -right-14 h-56 w-56 rounded-full
          bg-blob-2/30 blur-3xl"
        />

        <div className="relative">
          <h1 className="text-2xl sm:text-3xl font-bold text-heading mb-2">
            {terms.title}
          </h1>
          <p className="text-text/70">آخرین به‌روزرسانی: {lastUpdate}</p>
        </div>
      </section>

      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* TOC */}
        <aside className="lg:col-span-4">
          <div
            className="sticky top-28 rounded-2xl overflow-hidden
            border border-white/40 shadow-md"
          >
            <div className="relative bg-white/80 backdrop-blur-md p-5">
              <div
                className="pointer-events-none absolute -top-10 -left-10 h-28 w-28
                rounded-full bg-blob-2/25 blur-2xl"
              />
              <h2 className="relative text-lg font-semibold text-heading mb-2.5">
                فهرست
              </h2>
              <ul className="relative space-y-1">
                {terms.sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="group flex items-center justify-between rounded-xl px-3 py-1.5
                      text-heading/90 hover:bg-accent-050/60 transition-all"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="grid h-6 w-6 place-items-center rounded-full
                          bg-accent-600 text-white text-xs font-bold pt-0.5"
                        >
                          {faNum.format(i + 1)}
                        </span>
                        <span className="text-sm">{cleanTitle(s.title)}</span>
                      </span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <path
                          d="M9 5l7 7-7 7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Content */}
        <article
          className="relative lg:col-span-8 overflow-hidden rounded-2xl p-6 pt-8 sm:p-8
          bg-white/85 backdrop-blur-md border border-white/40 shadow-md"
        >
          <div
            className="pointer-events-none absolute -top-24 -right-20 h-64 w-64
            rounded-full bg-blob-1/20 blur-3xl"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-24 h-64 w-64
            rounded-full bg-blob-2/25 blur-3xl"
          />

          <div className="relative">
            {terms.sections.map((s, idx) => (
              <section
                id={s.id}
                key={s.id}
                className="relative scroll-mt-28 py-5 first:pt-18"
              >
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className="grid h-7 w-7 place-items-center rounded-full
                    bg-accent-600 text-white text-xs font-bold pt-px"
                  >
                    {faNum.format(idx + 1)}
                  </span>
                  <h3 className="text-xl font-bold text-heading">
                    {cleanTitle(s.title)}
                  </h3>
                </div>

                {Array.isArray(s.content) &&
                  s.content.map((p, i) => (
                    <p key={i} className="text-text/90 leading-8 mb-3">
                      {p}
                    </p>
                  ))}

                {Array.isArray(s.bullets) && (
                  <ul className="list-disc pr-6 space-y-2 text-text/90 leading-8">
                    {s.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}

                {idx < terms.sections.length - 1 && (
                  <div className="mt-6 border-t border-divider/50 border-2" />
                )}
              </section>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
