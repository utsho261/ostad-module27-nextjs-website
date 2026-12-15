import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Default metadata for the whole site, set with the Next.js Metadata API.
// Each page exports its own `metadata` object to override the title and
// description for that route.
export const metadata = {
  title: {
    default: "NovaEdge Digital — Web Design & Development Studio",
    template: "%s | NovaEdge Digital",
  },
  description:
    "NovaEdge Digital is a small studio building fast, responsive websites and web applications with modern tools such as Next.js, React and Django.",
  keywords: ["Next.js", "React", "web development", "UI/UX design", "Dhaka"],
  authors: [{ name: "Utsho Roy" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
