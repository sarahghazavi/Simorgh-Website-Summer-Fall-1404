import Navbar from "@components/Navbar";
import Footer from "@components/Footer";
import "../styles/global.css";

export const metadata = {
  title: "توسعه مواد پیشرفته سیمرغ",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="fa" dir="rtl" className="font-fa">
      <body>
        <Navbar />
        <main className="mx-auto w-[95%] py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
