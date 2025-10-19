import Link from "next/link";
import TeamCard from "@components/TeamCard";
import team from "@/content/team.json";

export const metadata = {
  title: "توسعه مواد پیشرفته سیمرغ | درباره ما",
};

export default function About() {
  const highlights = [
    {
      title: "تاسیس بر پایه اجماع نخبگان",
      desc: "همکاری متخصصان با سابقه در نفت، گاز، پتروشیمی، فولاد و خودروسازی",
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 -1 24 24"
          fill="none"
          aria-hidden="true"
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
      title: "رهبران علمی و صنعتی",
      desc: "حضور اساتید و مدیران نام‌آشنا با دهه‌ها تجربه و مدیریت R&D",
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
      title: "ظرفیت و همکاری خودرویی",
      desc: "تولید ۴۵۰٬۰۰۰ کاتالیست خودرو در سال و همکاری با خودروسازان بزرگ",
      icon: (
        <svg
          width="27"
          height="27"
          viewBox="0 2 24 24"
          fill="none"
          aria-hidden="true"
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
    <main className="mx-auto ww-[95%] py-8">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-2xl
        bg-card-bg/80 p-8 shadow-lg backdrop-blur-md"
      >
        <div
          className="pointer-events-none absolute -top-10 -left-10 h-48 w-48 rounded-full
          bg-card-corner/30 blur-3xl"
        />
        <div
          className="pointer-events-none absolute -top-10 -left-10 h-48 w-48 rounded-full
          bg-card-corner/30 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h1
              className="mb-3 text-[36px] md:text-[46px] font-extrabold leading-[1.2]
              text-heading"
            >
              درباره‌ی سیمرغ
            </h1>

            <p className="text-text/85 leading-8 text-justify">
              توسعه مواد پیشرفته سیمرغ ثمره‌ی همکاری استادان و مدیران باسابقه در
              نفت، گاز، پتروشیمی، فولاد و خودروسازی است.
              <br />
              با اتکا به تجربه‌های عمیق مدیریتی و تحقیق و توسعه، امروز تمرکز ما
              بر ارتقای کیفیت کاتالیست‌های خودرویی، بهره‌وری تولید و همکاری
              نزدیک با خودروسازان بزرگ کشور است.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href="/products" className="btn-frame btn-dark">
                مشاهده محصولات
              </Link>
              <Link href="/contact" className="btn-frame btn-accent">
                ارتباط با ما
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
      </section>

      {/* Introduction */}
      <section
        className="mt-12 rounded-2xl p-12
        border border-white/30 bg-white/70 shadow-md backdrop-blur-md"
      >
        <h2 className="mb-4 text-2xl font-bold text-heading">معرفی شرکت</h2>
        <div className="text-justify leading-8 text-text/85 space-y-4">
          <p>
            شرکت توسعه مواد پیشرفته سیمرغ با اجماع و هم‌فکری جمعی از نخبگان
            برجسته صنعت کاتالیست کشور تاسیس گردیده است. این شرکت حاصل همکاری
            گروهی از متخصصان و مدیران باسابقه در حوزه‌های نفت، گاز، پتروشیمی،
            فولاد و خودروسازی است که هر یک نقش مهمی در توسعه صنعت کاتالیست ایران
            ایفا کرده‌اند.
          </p>
          <p>
            در میان بنیان‌گذاران این مجموعه، نام دکتر مهران رضایی به عنوان
            دانشمند برجسته و استاد تمام دانشگاه علم و صنعت و از چهره‌های
            شناخته‌شده جهانی در حوزه کاتالیست به چشم می‌خورد که بیش از ۲۰ سال
            سابقه مدیریت در بخش تحقیق و توسعه شرکت سرو را داراست. همچنین مهندس
            امیر هومن کریمی وثیق، مدیرعامل سابق شرکت سرو ـ اولین و بزرگ‌ترین
            شرکت تولیدکننده کاتالیست در صنایع نفت، گاز، پتروشیمی و فولاد کشور ـ
            با بیش از ۳۰ سال تجربه در حوزه تولید کاتالیست‌های صنعتی و خودرویی و
            همچنین صنایع لوازم خانگی، از ارکان اصلی شکل‌گیری این شرکت است.
          </p>
          <p>
            از دیگر اعضای مؤسس می‌توان به مهندس ملیحه باقری با ۱۰ سال سابقه در
            صنعت خودروسازی و ۱۵ سال فعالیت به عنوان معاون طرح و برنامه شرکت سرو
            در حوزه نفت و گاز اشاره کرد. همچنین مهندس علیرضا گلدار، با ۳۰ سال
            سابقه در تولید مبدل‌های کاتالیستی خودرو و سیستم‌های اگزوز و مدیرعامل
            شرکت آریا پاک مبدل، به عنوان یکی از پایه‌گذاران فنی این مجموعه حضور
            دارد.
          </p>
          <p>
            در کنار این افراد، دکتر قاسم کساییان نیز با ۸ سال سابقه فعالیت در
            واحد تحقیقات نفت و گاز شرکت سرو و ۷ سال تجربه در تولید مواد شیمیایی،
            چسب و رزین به عنوان یکی از ارکان علمی و فنی شرکت نقش‌آفرین است.
          </p>
          <p>
            این تیم نخبه و با‌تجربه با هدف ارتقای سطح کیفی کاتالیست‌های خودرویی،
            کاهش هزینه‌های تولید، و یکسان‌سازی استاندارد محصولات در همکاری با
            خودروسازان بزرگ کشور از جمله ایران‌خودرو، سایپا، کرمان‌خودرو و
            مدیران‌خودرو گرد هم آمده‌اند. ظرفیت فعلی تولید شرکت ۴۵۰٬۰۰۰ قطعه
            کاتالیست خودرو در سال است و همکاری‌های صنعتی آن با خودروسازان کشور
            آغاز شده است.
          </p>
          <p>
            در برنامه‌های آتی، شرکت کاتالیست رضایی قصد دارد طی دو سال آینده
            فعالیت خود را به صنایع پتروشیمی، پالایشگاه و فولاد گسترش دهد. با
            توجه به پیشینه درخشان موسسان و تجارب ارزشمند آنان در صنایع مرتبط،
            انتظار می‌رود این مجموعه بتواند افق‌های نوینی در توسعه فناوری‌های
            بومی کاتالیست و ارتقای کیفیت صنعتی کشور بگشاید.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold text-heading">تیم ما</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {team.map((m) => (
            <TeamCard
              key={m.name}
              name={m.name}
              role={m.role}
              image={m.image}
              isLead={m.isLead}
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-12">
        <div
          className="flex flex-col items-center justify-between gap-4 rounded-2xl
          bg-card-bg/80 p-6 text-center shadow-lg backdrop-blur-md
          md:flex-row md:text-right"
        >
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-heading">
              آماده شروع همکاری هستید؟
            </h3>
            <p className="mt-1 text-text/80">
              برای پروژه‌های سفارشی، انتقال فناوری یا مشاوره‌ی فنی با ما در
              ارتباط باشید.
            </p>
          </div>
          <Link href="/contact" className="btn-frame btn-accent">
            تماس تلفنی
          </Link>
        </div>
      </section>
    </main>
  );
}
