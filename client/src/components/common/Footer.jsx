import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  CheckCircle2,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { name: "Home", path: "/" },
  { name: "Explore Cars", path: "/cars" },
  { name: "My Bookings", path: "/my-bookings" },
  { name: "About Us", path: "/about" },
  { name: "Contact Us", path: "/contact" },
];

const FLEET_LINKS = ["Hatchback", "Sedan", "SUV", "Open-Top / Thar"];

const SOCIAL_LINKS = [
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
  { icon: FaXTwitter, href: "https://x.com", label: "X (Twitter)" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaYoutube, href: "https://youtube.com", label: "YouTube" },
];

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

  return (
    <footer className="w-full border-t border-border bg-surface">
      {/* Newsletter */}
      <div className="bp-grid border-b border-border bg-surface-elevated/70">
        <div className="mx-4 flex flex-col justify-between gap-7 px-5 py-12 sm:mx-8 sm:px-8 lg:mx-50 lg:flex-row lg:items-center lg:py-14">
          <div className="max-w-lg">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              Stay in the loop
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Your next journey starts here.
            </h2>

            <p className="mt-2 text-sm leading-6 text-ink-muted">
              Subscribe for exclusive offers, travel inspiration, and the latest
              additions to our fleet.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full max-w-md">
            <div className="flex items-center gap-2 border border-border bg-surface p-1.5 focus-within:border-accent">
              <Mail size={18} className="ml-2 shrink-0 text-ink-subtle" />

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
                className="inline-flex shrink-0 items-center gap-2 border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
              >
                Subscribe
                <ArrowRight size={15} />
              </button>
            </div>

            {subscribed ? (
              <p className="mt-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-600">
                <CheckCircle2 size={14} />
                Thanks for subscribing!
              </p>
            ) : (
              <p className="mt-2 font-mono text-[11px] text-ink-subtle">
                No spam. Just occasional updates and offers.
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-4 px-5 py-14 sm:mx-8 sm:px-8 lg:mx-50 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-0">
          {/* Brand */}
          <div className="lg:col-span-4 lg:pr-8">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center border border-accent bg-accent text-accent-ink">
                <CarFront size={24} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight text-ink">
                Velo<span className="text-accent">Drive.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-ink-muted">
              Making every journey more comfortable, convenient, and memorable.
              Discover your perfect ride and enjoy the freedom of driving on
              your terms.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg text-ink-muted transition hover:border-accent hover:bg-accent hover:text-accent-ink"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                <ShieldCheck size={13} className="text-accent" />
                Secure payments
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                <Clock size={13} className="text-accent" />
                24/7 support
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:border-l lg:border-border lg:px-6">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-subtle">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-1 text-sm text-ink-muted transition hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Fleet */}
          <div className="lg:col-span-2 lg:border-l lg:border-border lg:px-6">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-subtle">
              Our Fleet
            </h3>

            <ul className="mt-5 space-y-3">
              {FLEET_LINKS.map((category) => (
                <li key={category}>
                  <Link
                    to={`/cars?category=${encodeURIComponent(category)}`}
                    className="group inline-flex items-center gap-1 text-sm text-ink-muted transition hover:text-accent"
                  >
                    {category}
                    <ChevronRight
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 lg:border-l lg:border-border lg:pl-8">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-subtle">
              Get in touch
            </h3>

            <p className="mt-5 text-sm leading-6 text-ink-muted">
              Have questions or need help with your booking? We&apos;d love to
              hear from you.
            </p>

            <div className="mt-5 space-y-3.5">
              <a
                href="tel:+913333333333"
                className="flex items-center gap-3 text-sm text-ink-muted transition hover:text-accent"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent">
                  <Phone size={15} />
                </span>
                +91 3333333333
              </a>

              <a
                href="mailto:support@velodrive.com"
                className="flex items-center gap-3 text-sm text-ink-muted transition hover:text-accent"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent">
                  <Mail size={15} />
                </span>
                support@velodrive.com
              </a>

              <div className="flex items-center gap-3 text-sm text-ink-muted">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent">
                  <MapPin size={15} />
                </span>
                Karnataka, India
              </div>

              <div className="flex items-center gap-3 text-sm text-ink-muted">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent">
                  <Clock size={15} />
                </span>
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
        <div className="mx-4 flex flex-col gap-4 px-5 py-6 font-mono text-[11px] text-ink-subtle sm:mx-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:mx-50">
          <p>© {CURRENT_YEAR} VeloDrive. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="transition hover:text-accent">
              Privacy Policy
            </Link>

            <Link to="/terms" className="transition hover:text-accent">
              Terms &amp; Conditions
            </Link>

            <Link
              to="/cancellation-policy"
              className="transition hover:text-accent"
            >
              Cancellation Policy
            </Link>
          </div>

          <p>Made for the love of driving.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
