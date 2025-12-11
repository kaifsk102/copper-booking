import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Copper Booking",
  description: "Helicopter booking experience",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden">
        <Header />
        <main>{children}</main>
        <Footer id="contact"/>
      </body>
    </html>
  );
}