
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  MapPin,
  Phone,
  Mail,
  Clock,
  LinkInterlocked,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Demo subscription feedback.
    setSubscribed(true);
    setEmail("");
  };

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Browse Cars", path: "/cars" },
    { name: "My Bookings", path: "/my-bookings" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const fleetLinks = [
    "Hatchback",
    "Sedan",
    "SUV",
    "Luxury",
  ];

  const socialLinks = [
    { icon: LinkInterlocked, href: "https://instagram.com", label: "Instagram" },
    { icon: LinkInterlocked, href: "https://facebook.com", label: "Facebook" },
    { icon: LinkInterlocked, href: "https://twitter.com", label: "Twitter" },
    { icon: LinkInterlocked, href: "https://linkedin.com", label: "LinkedIn" },
  ];

  return (
    <footer className="w-full border-t shadow-[0_-8px_24px_-6px_rgba(0,0,0,0.08)] dark:shadow-[0_-10px_28px_-6px_rgba(0,0,0,0.45)] border-border bg-surface">

      {/* Newsletter */}
      <div className="border-b px-50 border-border bg-surface-elevated/60">
        <div className="flex flex-col justify-between gap-7 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:py-14">

          <div className="max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Stay in the loop
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Your next journey starts here.
            </h2>

            <p className="mt-2 text-sm leading-6 text-ink-muted">
              Subscribe for exclusive offers, travel inspiration,
              and the latest additions to our fleet.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-md"
          >
            <div className="flex gap-2 rounded-xl border border-border bg-surface p-1.5">
              <Mail
                size={18}
                className="ml-2 mt-2.5 shrink-0 text-ink-subtle"
              />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-ink outline-none placeholder:text-ink-subtle"
              />

              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
              >
                Subscribe
                <ArrowRight size={15} />
              </button>
            </div>

            {subscribed ? (
              <p className="mt-2 text-xs text-emerald-600">
                Thanks for subscribing!
              </p>
            ) : (
              <p className="mt-2 text-xs text-ink-subtle">
                No spam. Just occasional updates and offers.
              </p>
            )}
          </form>

        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-50 max-w-8xl px-5 py-14 sm:px-8 lg:py-16">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-ink">
                <CarFront size={23} />
              </div>

              <span className="text-xl font-bold tracking-tight">
                Velo<span className="text-accent">Drive.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-ink-muted">
              Making every journey more comfortable, convenient,
              and memorable. Discover your perfect ride and enjoy
              the freedom of driving on your terms.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg text-ink-muted transition hover:border-accent hover:bg-accent hover:text-accent-ink"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>

            <div className="mt-7 inline-flex items-center gap-2 rounded-lg bg-bg px-3 py-2 text-xs font-medium text-ink-muted">
              <ShieldCheck size={15} className="text-accent" />
              Your journey, our priority.
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-ink-muted transition hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Fleet */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold">
              Our Fleet
            </h3>

            <ul className="mt-5 space-y-3.5">
              {fleetLinks.map((category) => (
                <li key={category}>
                  <Link
                    to={`/cars?category=${encodeURIComponent(category)}`}
                    className="inline-flex items-center gap-1 text-sm text-ink-muted transition hover:text-accent"
                  >
                    {category}
                    <ChevronRight
                      size={13}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold">
              Get in touch
            </h3>

            <p className="mt-5 text-sm leading-6 text-ink-muted">
              Have questions or need help with your booking?
              We'd love to hear from you.
            </p>

            <div className="mt-5 space-y-4">

              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-sm text-ink-muted transition hover:text-accent"
              >
                <Phone size={17} className="shrink-0 text-accent" />
                +91 3333333333
              </a>

              <a
                href="mailto:support@velodrive.com"
                className="flex items-center gap-3 text-sm text-ink-muted transition hover:text-accent"
              >
                <Mail size={17} className="shrink-0 text-accent" />
                support@velodrive.com
              </a>

              <div className="flex items-start gap-3 text-sm text-ink-muted">
                <MapPin size={17} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  Karnataka, India
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm text-ink-muted">
                <Clock size={17} className="shrink-0 text-accent" />
                Monday – Sunday, 24/7
              </div>

            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-accent-hover"
            >
              Contact our team
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="mx-30 flex max-w-8xl flex-col gap-4 px-5 py-6 text-xs text-ink-subtle sm:px-8 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} VeloDrive. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              to="/privacy-policy"
              className="transition hover:text-accent"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="transition hover:text-accent"
            >
              Terms & Conditions
            </Link>

            <Link
              to="/cancellation-policy"
              className="transition hover:text-accent"
            >
              Cancellation Policy
            </Link>
          </div>

          <p className="font-medium">
            Made for the love of driving.
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
