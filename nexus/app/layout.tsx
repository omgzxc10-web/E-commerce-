import "./globals.css";
import Navbar from "./navbar/navbar";
import Hero from "./components/storefront/Hero/hero";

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
    </html>
  );
}