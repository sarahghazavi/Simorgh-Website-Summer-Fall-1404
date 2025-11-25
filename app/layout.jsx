import Navbar from "@components/Navbar";
import Footer from "@components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import "../styles/global.css";

export const metadata = {
  title: "توسعه مواد پیشرفته سیمرغ",
  description: "از پژوهش تا محصول؛ طراحی و توسعه مواد پیشرفته",
  icons: {
    icon: [
      {
        url: "/images/favicon/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/images/favicon/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/images/favicon/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/images/favicon/apple-touch-icon.png",
  },
  manifest: "/images/favicon/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className="font-fa">
      <body>
          <Navbar />
          <main className="mx-auto w-[95%] py-8">{children}</main>
          <ScrollToTop />
          <Footer />
      </body>
    </html>
  );
}
