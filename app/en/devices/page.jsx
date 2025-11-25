import Image from "next/image";
import devices from "@/content/devicesen.json";

export const metadata = {
  title: "Simurgh Advanced Materials | Devices",
};

export default function DevicesEn() {
  return (
    <main className="mx-auto w-[95%] py-8" dir="ltr" lang="en">
      {/* Hero */}
      <section className="mt-10 mb-10">
        <div className="glass-surface p-10">
          <div className="soft-shine" />
          <div className="glass-ring" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-heading mb-4">
            Devices & laboratory equipment
          </h1>
          <p className="text-justify leading-8 text-text">
            Simurgh Advanced Materials Development has established a dedicated
            laboratory infrastructure to support the development and
            optimization of automotive catalysts. This infrastructure is
            specifically designed for the design, synthesis, conditioning and
            performance evaluation of catalytic systems. The key devices and
            their role in the catalyst development process are summarised
            below:
          </p>
        </div>
      </section>

      {/* Devices */}
      <section className="mt-10 mb-10 space-y-12">
        {devices.map((d) => (
          <article key={d.id} className="glass-surface p-10">
            <div className="soft-shine" />
            <div className="glass-ring" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* Image */}
              <div className="order-1 md:order-2 glass-surface">
                <div
                  className="relative h-56 sm:h-64 md:w-full min-h-[240px]
                  rounded-xl overflow-hidden"
                >
                  {d.image ? (
                    <Image
                      src={d.image}
                      alt={d.title}
                      fill
                      sizes="(min-width:1024px) 50vw, 100vw"
                      className="object-contain object-center"
                      priority={d.id === 1}
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center text-image-bg">
                      Image not found
                    </div>
                  )}
                </div>
              </div>

              {/* Text */}
              <div className="order-2 md:order-1 glass-surface p-10">
                <h2 className="text-xl font-bold text-heading mb-4">
                  {d.title}
                </h2>
                {d.summary && (
                  <p className="text-text leading-8 mb-3 text-justify">
                    {d.summary}
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Summary */}
      <section className="mt-10 mb-10">
        <div className="glass-surface p-10">
          <div className="soft-shine" />
          <div className="glass-ring" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-heading mb-4">
            Summary
          </h1>
          <p className="text-justify leading-8 text-text">
            The combination of these laboratory systems enables Simurgh Advanced
            Materials to perform all stages of automotive catalyst development –
            from design, synthesis and ageing to characterisation and
            performance testing – in a comprehensive and controlled manner.
            Together, they provide a robust platform for producing next-
            generation catalysts with high efficiency, long service life and
            full compliance with international emission standards.
          </p>
        </div>
      </section>
    </main>
  );
}
