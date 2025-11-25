import Link from "next/link";
import TeamCard from "@components/TeamCard";
import team from "@/content/teamen.json";

export const metadata = {
  title: "Simurgh Advanced Materials | About",
};

export default function AboutEn() {
  const highlights = [
    {
      title: "Founded by industry experts",
      desc: "Collaboration between experienced specialists from oil, gas, petrochemical, steel and automotive sectors.",
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 -1 24 24"
          fill="none"
        >
          <path
            d="M3 9l9-4 9 4-9 4-9-4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M7 11v3c0 1.1 2.7 2 5 2s5-.9 5-2v-3"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M16.5 5.5l.4.9.9.4-.9.4-.4.9-.4-.9-.9-.4.9-.4.4-.9Z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      title: "Scientific and industrial leadership",
      desc: "Led by renowned professors and executives with decades of R&D and management experience.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="7.5"
            r="3.5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M5 20a7 7 0 0 1 14 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: "Automotive capacity and partnerships",
      desc: "Annual production capacity of 450,000 automotive catalysts and cooperation with major car manufacturers.",
      icon: (
        <svg
          width="27"
          height="27"
          viewBox="0 2 24 24"
          fill="none"
        >
          <path
            d="M5 14l2-5h10l2 5v3H5v-3Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle
            cx="8"
            cy="17"
            r="1.5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="16"
            cy="17"
            r="1.5"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      ),
    },
  ];

  return (
    <main className="mx-auto w-[95%] py-8" dir="ltr" lang="en">
      {/* Hero */}
      <section className="mt-10 mb-10">
        <div className="glass-surface">
          <div className="soft-shine" />
          <div className="glass-ring" />
          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 p-10">
            <div>
              <h1
                className="mb-3 text-[36px] md:text-[46px] font-extrabold leading-[1.2]
              text-heading"
              >
                About Simurgh
              </h1>

              <p className="text-text/85 leading-8 text-justify">
                Simurgh Advanced Materials Development is the outcome of
                collaboration between distinguished academics and seasoned
                managers in the oil, gas, petrochemical, steel, and automotive
                sectors.
                <br />
                Leveraging decades of managerial expertise and deep experience in
                research and development, we are focused on improving the quality
                of automotive catalysts, enhancing production efficiency, and
                strengthening partnerships with major automobile manufacturers.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link href="/en/products" className="btn-frame btn-dark">
                  View products
                </Link>
                <Link href="/en/contact" className="btn-frame btn-accent">
                  Contact us
                </Link>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-2">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded-xl border border-white/30 bg-white/70 p-4
                text-text/95 shadow-md backdrop-blur-md"
                >
                  <div
                    className="mb-2 inline-flex h-9 w-9
                  items-center justify-center rounded-full
                  bg-icon-bg/10 text-icon-text"
                  >
                    {h.icon}
                  </div>
                  <div className="font-semibold text-heading">{h.title}</div>
                  <div className="text-sm text-text/80 mt-1">{h.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mt-10 mb-10">
        <div className="glass-surface p-10">
          <div className="soft-shine" />
          <div className="glass-ring" />
          <h2 className="mb-4 text-2xl font-bold text-heading">Company background</h2>
          <div className="text-justify leading-8 text-text/85 space-y-4">
            <p>
              Simurgh Advanced Materials Development was founded through the
              consensus and joint vision of leading experts in Iran&apos;s
              catalyst industry. The company brings together experienced
              professionals and managers from the oil, gas, petrochemical,
              steel and automotive sectors, each of whom has played a
              significant role in the development of the national catalyst
              industry.
            </p>
            <p>
              Among the founders is Dr. Mehran Rezaei, a distinguished
              scientist and full professor at Iran University of Science and
              Technology and a globally recognized figure in the field of
              catalysts, with more than 20 years of experience as head of
              R&amp;D at Serva Co. Another key founder is Eng. Amir-Hooman
              Karimi Vasiq, former CEO of Serva, the first and largest producer
              of catalysts for the oil, gas, petrochemical and steel industries
              in Iran, with over 30 years of experience in industrial and
              automotive catalysts and home-appliance industries.
            </p>
            <p>
              Other founding members include Eng. Maliheh Bagheri, with 10
              years of experience in the automotive industry and 15 years as
              deputy for planning and projects at Serva in the oil and gas
              sector; and Eng. Alireza Goldar, with 30 years of experience in
              manufacturing automotive catalytic converters and exhaust systems
              and CEO of Arya Pak Mobadel, who is one of the technical
              co-founders of the company.
            </p>
            <p>
              In addition, Dr. Ghasem Kasaaian contributes as a key scientific
              and technical pillar of the company, with 8 years of experience
              in the oil and gas R&amp;D unit of Serva and 7 years in the
              production of chemicals, adhesives and resins.
            </p>
            <p>
              This elite and experienced team has come together to enhance the
              quality level of automotive catalysts, reduce production costs and
              harmonize product standards in collaboration with major car
              manufacturers including Iran Khodro, Saipa, Kerman Motor and
              Modiran Khodro. The company&apos;s current production capacity is
              450,000 automotive catalyst units per year, and industrial
              cooperation with these manufacturers has already started.
            </p>
            <p>
              In its future plans, the company aims to expand its activities
              within the next two years to petrochemical complexes, refineries
              and steel plants. Considering the founders&apos; strong track
              record and their valuable experience in related industries,
              Simurgh is expected to open new horizons in the development of
              local catalyst technologies and in improving the industrial
              quality level of the country.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold text-heading mb-7">Our team</h2>
        <div className="grid grid-cols-2 gap-7 sm:grid-cols-3 md:grid-cols-4">
          {team.map((m) => (
            <TeamCard
              key={m.name}
              name={m.name}
              role={m.role}
              image={m.image}
              isLead={m.isLead}
              fa={false}
            />
          ))}
        </div>
      </section>

      {/* CTA */}

      <section className="mt-20">
        <div
          className="glass-surface p-6 gap-4 flex flex-col
          items-center justify-between text-center md:flex-row md:text-left"
        >
          <div className="glass-ring" />
          <div className="space-y-3 md:text-left max-w-2xl">
            <h3 className="text-xl font-bold text-heading">
              Ready to start working together?
            </h3>
            <p className="mt-1 text-text/90">
              Contact us for custom projects, technology transfer or technical
              consulting.
            </p>
          </div>
          <Link href="/en/contact" className="btn-frame btn-accent mt-3 md:mt-0">
            Call us
          </Link>
        </div>
      </section>
    </main>
  );
}
