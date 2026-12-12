import "./globals.css";
import Navbar from "./navbar/navbar";
import Footer from "./Footer/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>
        <Navbar />
        {children}
      </body>
        <Footer />
    </html>
  );
}