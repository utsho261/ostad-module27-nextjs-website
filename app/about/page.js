import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us",
  description:
    "Learn about NovaEdge Digital — who we are, what we value, and the small team behind our web design and development work.",
};

const values = [
  {
    icon: "🎯",
    title: "Quality First",
    text: "We would rather ship one thing properly than three things halfway. Every project is tested on real devices before launch.",
  },
  {
    icon: "🤝",
    title: "Honest Communication",
    text: "Clear timelines, clear pricing and regular updates. If something will take longer, you will hear it from us first.",
  },
  {
    icon: "📈",
    title: "Built to Grow",
    text: "We choose proven, maintainable technology so your website can grow with your business instead of being rebuilt every year.",
  },
];

const team = [
  {
    initials: "UR",
    name: "Utsho Roy",
    role: "Full-Stack Developer",
    bio: "Builds backends with Python and Django and frontends with React and Next.js. Cares about clean code and fast pages.",
  },
  {
    initials: "SA",
    name: "Sumaiya Akter",
    role: "UI/UX Designer",
    bio: "Turns rough ideas into simple, friendly interfaces and design systems that developers actually enjoy building.",
  },
  {
    initials: "AA",
    name: "Afrin Achol",
    role: "Project Coordinator",
    bio: "Keeps projects on schedule, runs quality checks and makes sure clients always know what happens next.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1>A small team with a simple promise</h1>
          <p className="lead">
            Good websites, honest advice, and no jargon — that is how NovaEdge
            Digital has worked since day one.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <Image
            src="/about.svg"
            alt="Illustration of the NovaEdge team collaborating on a project"
            width={1200}
            height={900}
            unoptimized
            className="about-image"
          />
          <div>
            <span className="eyebrow">Our Story</span>
            <h2>Started in Dhaka, working for clients everywhere</h2>
            <p>
              NovaEdge Digital began as a group of computer science graduates
              who kept seeing the same problem: small businesses paying for
              websites that were slow, hard to update and invisible on Google.
              We started the studio to fix exactly that.
            </p>
            <p>
              Today we design and build websites and web applications for
              startups, local businesses and individual professionals. Our
              stack — Next.js and React on the frontend, Django and PostgreSQL
              on the backend — lets us deliver sites that are fast for
              visitors and easy for owners to manage.
            </p>
            <p>
              Whether you need a four-page company website or a complete
              e-commerce platform, you will always talk directly to the people
              building it.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our Values</span>
            <h2>How we work</h2>
          </div>
          <div className="values-grid">
            {values.map((value) => (
              <article className="card" key={value.title}>
                <div className="card-icon" aria-hidden="true">
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Meet the Team</span>
            <h2>The people behind NovaEdge</h2>
          </div>
          <div className="team-grid">
            {team.map((member) => (
              <article className="team-card" key={member.name}>
                <div className="avatar" aria-hidden="true">
                  {member.initials}
                </div>
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p>{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container">
          <h2>Want to work with us?</h2>
          <p>
            We take on a small number of projects at a time so every client
            gets our full attention.
          </p>
          <Link href="/contact" className="btn">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
