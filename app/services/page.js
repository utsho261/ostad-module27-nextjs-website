import Link from "next/link";

export const metadata = {
  title: "Our Services",
  description:
    "Web development, UI/UX design, backend APIs, e-commerce, SEO and maintenance services from NovaEdge Digital.",
};

const services = [
  {
    icon: "💻",
    title: "Web Development",
    text: "Responsive, high-performance websites built with Next.js and React, optimised for speed and search engines from the start.",
    points: ["Business & portfolio websites", "Landing pages", "Performance optimisation"],
    price: "Starting from ৳25,000",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    text: "Research-driven interface design that makes your product easy to understand and enjoyable to use on every screen size.",
    points: ["Wireframes & prototypes", "Design systems", "Mobile-first layouts"],
    price: "Starting from ৳15,000",
  },
  {
    icon: "⚙️",
    title: "Backend & APIs",
    text: "Secure, well-documented backends with Python, Django and Django REST Framework, backed by PostgreSQL databases.",
    points: ["REST API development", "Authentication & roles", "Database design"],
    price: "Starting from ৳30,000",
  },
  {
    icon: "🛒",
    title: "E-commerce Solutions",
    text: "Complete online stores with product management, cart, checkout and order tracking — ready to take real orders.",
    points: ["Product & order management", "Payment integration", "Admin dashboard"],
    price: "Starting from ৳45,000",
  },
  {
    icon: "🚀",
    title: "SEO & Growth",
    text: "Technical SEO, metadata and analytics setup so customers can find you on Google and you can measure what works.",
    points: ["Technical SEO audit", "Metadata & sitemap setup", "Analytics integration"],
    price: "Starting from ৳10,000",
  },
  {
    icon: "🛠️",
    title: "Maintenance & Support",
    text: "Ongoing updates, backups, security patches and small improvements, so your website stays healthy after launch.",
    points: ["Regular updates & backups", "Security monitoring", "Priority support"],
    price: "Starting from ৳5,000/month",
  },
];

const steps = [
  {
    title: "1. Discover",
    text: "We talk about your goals, audience and budget, then agree on a clear plan and fixed quote.",
  },
  {
    title: "2. Design",
    text: "You review wireframes and visual designs and give feedback before any code is written.",
  },
  {
    title: "3. Build",
    text: "We develop the site with regular progress updates and a staging link you can check anytime.",
  },
  {
    title: "4. Launch & Support",
    text: "We test on real devices, launch, and stay available for updates and improvements.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Our Services</span>
          <h1>Services that cover your whole project</h1>
          <p className="lead">
            From the first sketch to long-term support, everything is handled
            by one small, accountable team.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <div className="card-icon" aria-hidden="true">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="price">{service.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our Process</span>
            <h2>How a project works</h2>
            <p className="lead">
              A simple, transparent process with no surprises.
            </p>
          </div>
          <div className="card-grid">
            {steps.map((step) => (
              <article className="card" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container">
          <h2>Not sure which service you need?</h2>
          <p>
            Describe your goal and we will recommend the simplest option that
            gets you there — even if that means a smaller project.
          </p>
          <Link href="/contact" className="btn">
            Ask for Advice
          </Link>
        </div>
      </section>
    </>
  );
}
