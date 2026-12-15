import Image from "next/image";
import Link from "next/link";

export const metadata = {
  // `absolute` because the layout's title template does not apply to the
  // home page, which lives in the same route segment as the root layout.
  title: { absolute: "Home | NovaEdge Digital" },
  description:
    "NovaEdge Digital builds fast, responsive websites and web applications. Explore our services and start your next project with us.",
};

const highlights = [
  {
    icon: "💻",
    title: "Web Development",
    text: "Modern, responsive websites and web apps built with Next.js, React and Django — fast to load and easy to maintain.",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    text: "Clean, user-centred interfaces designed around your customers, from wireframes to polished design systems.",
  },
  {
    icon: "🚀",
    title: "SEO & Growth",
    text: "Technical SEO, performance tuning and analytics setup so the right people actually find your website.",
  },
];

const stats = [
  { value: "60+", label: "Projects delivered" },
  { value: "40+", label: "Happy clients" },
  { value: "5+", label: "Years of experience" },
  { value: "98%", label: "Client satisfaction" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Digital Services Studio</span>
            <h1>We build websites that help your business grow</h1>
            <p className="lead">
              NovaEdge Digital is a small, focused team of developers and
              designers. We turn ideas into fast, accessible and reliable web
              experiences — from a simple landing page to a full web
              application.
            </p>
            <div className="hero-actions">
              <Link href="/services" className="btn btn-primary">
                Explore Services
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Contact Us
              </Link>
            </div>
          </div>

          <Image
            src="/hero.svg"
            alt="Illustration of a modern website dashboard designed by NovaEdge Digital"
            width={1200}
            height={900}
            priority
            unoptimized
            className="hero-image"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">What We Do</span>
            <h2>Everything you need to succeed online</h2>
            <p className="lead">
              Design, development and growth support under one roof, so you
              can focus on running your business.
            </p>
          </div>

          <div className="card-grid">
            {highlights.map((item) => (
              <article className="card" key={item.title}>
                <div className="card-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container stats">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <div className="container">
          <h2>Have a project in mind?</h2>
          <p>
            Tell us about your idea and we will reply within one business day
            with honest advice and a clear next step.
          </p>
          <Link href="/contact" className="btn">
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
