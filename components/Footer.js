import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  "Web Development",
  "UI/UX Design",
  "Backend & APIs",
  "SEO & Growth",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="logo footer-logo">
            Nova<span>Edge</span>
          </p>
          <p className="footer-text">
            A small digital services studio helping businesses launch fast,
            accessible and reliable websites and web applications.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h3>Quick Links</h3>
          <ul className="footer-list">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3>Services</h3>
          <ul className="footer-list">
            {serviceLinks.map((service) => (
              <li key={service}>
                <Link href="/services">{service}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Get in Touch</h3>
          <ul className="footer-list">
            <li>Mirpur, Dhaka, Bangladesh</li>
            <li>
              <a href="mailto:hello@novaedge.example">hello@novaedge.example</a>
            </li>
            <li>
              <a href="tel:+8801700000000">+880 1700-000000</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {year} NovaEdge Digital. Built with Next.js by Utsho Roy.
        </p>
      </div>
    </footer>
  );
}
