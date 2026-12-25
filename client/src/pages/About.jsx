import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Clock3,
  Headphones,
  Route,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: ShieldCheck,
    title: "Trust comes first",
    description:
      "Clear rental information and straightforward policies help you book with confidence.",
  },
  {
    icon: Wallet,
    title: "Transparent pricing",
    description:
      "Know what you're paying for, with pricing and security deposits clearly displayed.",
  },
  {
    icon: Clock3,
    title: "Convenience matters",
    description:
      "A simple booking experience makes finding your next ride easier.",
  },
];

const benefits = [
  {
    icon: CarFront,
    title: "A car for every journey",
    description:
      "From practical everyday drives to comfortable weekend getaways, find a car that fits your plans.",
  },
  {
    icon: ShieldCheck,
    title: "Clear rental details",
    description:
      "Explore important information like transmission, fuel type, seating capacity and deposits before booking.",
  },
  {
    icon: Headphones,
    title: "Support when you need it",
    description:
      "We're building an experience where getting help and finding answers feels simple.",
  },
];

const About = () => {
  return (
    <main className="bg-bg mx-50 text-ink">
      {/* Hero */}
      <section className="px-5 pt-14 pb-14 sm:px-8 lg:pt-20 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                About VeloDrive
              </span>
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Every journey deserves a{" "}
              <span className="text-accent">better beginning.</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted">
              VeloDrive is built around one simple idea: renting a car should
              feel easy, transparent, and convenient. Find a ride that fits your
              plans and make the most of every journey.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/cars"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
              >
                Explore our cars
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:bg-surface-elevated"
              >
                Get in touch
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-elevated">
              <img
                src="https://imgs.search.brave.com/crmrD7xN4Qbl4XLIbOF-KGVAjxwHGE-A469Ey7CIe3k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dC5hdXRvY2FyaW5k/aWEuY29tL3N0YXRp/Yy9ob21lcGFnZS1j/YXJvdXNlbC8yMDI2/MTExOF8wNjIyNDhf/ZjQzYWJlNjMucG5n/P3c9NzI4JnE9NzUm/Zm09YXV0bw"
                alt="Car on an open road"
                className="h-[300px] w-full object-cover sm:h-[400px]"
              />
            </div>

            <div className="absolute -bottom-5 left-4 rounded-xl border border-border bg-surface p-4 shadow-md sm:left-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Route size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">Your journey</p>
                  <p className="text-xs text-ink-muted">Starts with the right ride.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-5 pb-14 sm:px-8">
        <div className="grid gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Our story
            </p>
            <h2 className="mt-3 max-w-md text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Making every drive feel simpler.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-ink-muted">
              We’re building a rental experience that feels clear from the first
              search to the moment you pick up the keys.
            </p>
          </div>

          <div className="space-y-4 text-sm leading-7 text-ink-muted sm:text-base">
            <p>
              We believe getting from one place to another should be the easy
              part of your plans. Finding the right rental car shouldn't involve
              confusion, complicated information, or unnecessary steps.
            </p>
            <p>
              That's why VeloDrive focuses on a straightforward rental
              experience. Browse available cars, compare their features, and
              understand the rental details before making your choice.
            </p>
            <p>
              Whether it's a short city drive, a family trip, or a weekend
              getaway, we're here to help you find a ride that suits the journey
              ahead.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-5 pb-14 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            What matters to us
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            The values behind every drive.
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink-muted sm:text-base">
            A good rental experience starts with the little things done right.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <article
                key={value.title}
                className="rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon size={20} />
                  </div>
                  <span className="text-xs font-semibold text-ink-subtle">0{index + 1}</span>
                </div>

                <h3 className="mt-5 text-base font-semibold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{value.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 pb-14 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface-elevated">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85"
              alt="Interior of a modern car"
              className="h-[300px] w-full object-cover sm:h-[420px]"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              The VeloDrive difference
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              More clarity. Less hassle. Better journeys.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-ink-muted sm:text-base">
              We've designed the experience around what matters when choosing
              your next rental car.
            </p>

            <div className="mt-7 space-y-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="flex gap-4 rounded-xl border border-border bg-surface p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Icon size={19} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-ink">{benefit.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-ink-muted">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#171717] px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-4 -top-10 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c28a5b]">
              Your next journey awaits
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to find your next ride?
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
              Explore our collection and find a car that makes every mile worthwhile.
            </p>

            <Link
              to="/cars"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#c28a5b] px-5 py-3 text-sm font-semibold text-[#171717] transition hover:bg-[#d6a47f]"
            >
              Explore cars
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
