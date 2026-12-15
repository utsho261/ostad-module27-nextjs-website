import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact NovaEdge Digital for web development, design and SEO services. Send us a message and we will reply within one business day.",
};

const contactInfo = [
  {
    icon: "📍",
    label: "Office",
    value: "Mirpur, Dhaka, Bangladesh",
  },
  {
    icon: "✉️",
    label: "Email",
    value: "hello@novaedge.example",
  },
  {
    icon: "📞",
    label: "Phone",
    value: "+880 1700-000000",
  },
  {
    icon: "🕐",
    label: "Working Hours",
    value: "Saturday – Thursday, 9:00 AM – 6:00 PM",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let&apos;s talk about your project</h1>
          <p className="lead">
            Fill in the form or reach us directly — we usually reply within
            one business day.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Contact information</h2>
            <p>
              Prefer email or a phone call? Use the details below. For project
              enquiries, the form helps us reply with a useful first answer.
            </p>

            {contactInfo.map((item) => (
              <div className="info-item" key={item.label}>
                <div className="card-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <div>
                  <strong>{item.label}</strong>
                  <span>{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
