import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
<<<<<<< HEAD
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});
=======
>>>>>>> a569954af706a074ebcfdfaa6352d5a46610895d

export const metadata = {
  title: "My Website",
  description: "Next.js frontend project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
<<<<<<< HEAD
      <body className={poppins.variable}>
=======
      <body>
>>>>>>> a569954af706a074ebcfdfaa6352d5a46610895d
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
