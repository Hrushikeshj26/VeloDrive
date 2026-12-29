import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import toast from "react-hot-toast";
import { CornerMarks, Eyebrow } from "../components/common/Blueprint.jsx";

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Call us",
    value: "+91 3333333333",
    hint: "Mon – Sun, 24/7",
    href: "tel:+913333333333",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "support@velodrive.com",
    hint: "Replies within 24 hours",
    href: "mailto:support@velodrive.com",
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: "Karnataka, India",
    hint: "Pickup hubs across the city",
  },
  {
    icon: Clock,
    label: "Support hours",
    value: "Monday – Sunday",
    hint: "Available 24/7 for emergencies",
  },
];

const FAQS = [
  {
    question: "How do I book a car?",
    answer:
      "Browse the fleet, open a car you like, choose your dates and hubs, then pay securely through Razorpay. Your booking request is reviewed and approved by our team.",
  },
  {
    question: "What is the refundable security deposit?",
    answer:
      "The deposit is collected along with the rental fare and is refundable after the trip is completed with no damage or violations.",
  },
  {
    question: "Can I cancel or change my booking?",
    answer:
      "Contact our support team with your booking ID and we'll help you with changes. Approved bookings are subject to our cancellation policy.",
  },
  {
    question: "Is my payment secure?",
    answer:
      "Yes. Payments are processed by Razorpay. We never store your card or UPI details, and every payment is verified on our server before confirming your booking.",
  },
];

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (sent) setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    toast.success("Message sent! Our team will get back to you soon.");
    setForm(INITIAL_FORM);
  };

  return (
    <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
      {/* Hero */}
      <section className="relative border-b border-border bp-grid px-5 py-12 sm:px-8 lg:py-14">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5">
            <span className="h-1.5 w-1.5 bg-accent" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              Contact VeloDrive
            </span>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            We're here to help with your{" "}
            <span className="text-accent">next drive.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted">
            Questions about a booking, payments or our fleet? Reach out and our
            support team will get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact details + form */}
      <section className="px-5 py-14 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact info cards */}
          <div className="grid h-fit gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {CONTACT_ITEMS.map(({ icon: Icon, label, value, hint, href }) => {
              const content = (
                <>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-ink-subtle">
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {value}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">{hint}</p>
                  </div>
                </>
              );

              return href ? (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 bg-surface p-4 transition hover:bg-bg"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={label}
                  className="flex items-center gap-4 bg-surface p-4"
                >
                  {content}
                </div>
              );
            })}

            {/* Quick help note */}
            <div className="bg-surface p-4 sm:col-span-2 lg:col-span-1">
              <div className="flex items-start gap-3 border-l-2 border-accent pl-3">
                <MessageSquare size={18} className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Booking already made?
                  </p>
                  <p className="mt-1 text-xs leading-5 text-ink-muted">
                    Keep your booking ID ready (shown in My Bookings) so we can
                    help you faster.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="relative space-y-5 border border-border bg-surface p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <CornerMarks />

            <div className="border-b border-border pb-5">
              <Eyebrow>Send a message</Eyebrow>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
                How can we help?
              </h2>
            </div>

            {sent && (
              <div className="flex items-start gap-3 rounded-md border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Message sent successfully</p>
                  <p className="mt-0.5 text-xs opacity-90">
                    Thanks for reaching out. Our team will reply within 24 hours.
                  </p>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent focus:ring-2 focus:ring-ring-accent/25"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent focus:ring-2 focus:ring-ring-accent/25"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-medium"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Booking, payment, fleet or something else"
                className="w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent focus:ring-2 focus:ring-ring-accent/25"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent focus:ring-2 focus:ring-ring-accent/25"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-border pt-5">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
              >
                <Send size={16} />
                Send Message
              </button>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Avg. response time: under 24 hours
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="max-w-2xl">
          <Eyebrow>Quick answers</Eyebrow>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
          {FAQS.map((faq) => (
            <article key={faq.question} className="bg-surface p-5">
              <h3 className="text-sm font-semibold text-ink">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
