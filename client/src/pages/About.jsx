
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Check,
  Clock3,
  ShieldCheck,
  Wallet,
  Headphones,
  MapPin,
  Route,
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
    <main className="bg-bg text-ink">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 lg:px-12 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              About VeloDrive
            </span>

            <h1 className="mt-7 max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Every journey deserves a{" "}
              <span className="text-accent">better beginning.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-ink-muted">
              VeloDrive is built around one simple idea: renting a car should
              feel easy, transparent and convenient. Find a ride that fits your
              plans and make the most of every journey.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/cars"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-medium text-accent-ink transition hover:bg-accent-hover"
              >
                Explore our cars
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-medium transition hover:bg-surface-elevated"
              >
                Get in touch
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl bg-surface-elevated">
              <img
                src="https://imgs.search.brave.com/crmrD7xN4Qbl4XLIbOF-KGVAjxwHGE-A469Ey7CIe3k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dC5hdXRvY2FyaW5k/aWEuY29tL3N0YXRp/Yy9ob21lcGFnZS1j/YXJvdXNlbC8yMDI2/MTExOF8wNjIyNDhf/ZjQzYWJlNjMucG5n/P3c9NzI4JnE9NzUm/Zm09YXV0bw"
                alt="Luxury car on an open road"
                className="h-[340px] w-full object-cover sm:h-[440px]"
              />
            </div>

            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-border bg-surface p-5 shadow-xl sm:left-auto sm:right-8 sm:w-64">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Route size={21} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Your journey</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Starts with the right ride.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-28">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Our story
            </span>

            <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
              Making every drive feel simpler.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-ink-muted sm:text-base">
            <p>
              We believe getting from one place to another should be the easy
              part of your plans. Finding the right rental car shouldn't involve
              confusion, complicated information or unnecessary steps.
            </p>

            <p>
              That's why VeloDrive focuses on a straightforward rental
              experience. Browse available cars, compare their features and
              understand the rental details before making your choice.
            </p>

            <p>
              Whether it's a short city drive, a family trip or a weekend
              getaway, we're here to help you find a ride that suits the
              journey ahead.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            What matters to us
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            The values behind every drive.
          </h2>

          <p className="mt-4 text-sm leading-7 text-ink-muted sm:text-base">
            A good rental experience starts with the little things done right.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="rounded-2xl border border-border bg-surface p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={22} />
                </div>

                <span className="mt-8 block text-xs font-medium text-ink-subtle">
                  0{index + 1}
                </span>

                <h3 className="mt-2 text-lg font-semibold">{value.title}</h3>

                <p className="mt-3 text-sm leading-7 text-ink-muted">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
          <div className="overflow-hidden rounded-3xl bg-surface-elevated">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85"
              alt="Interior of a modern car"
              className="h-[360px] w-full object-cover sm:h-[480px]"
            />
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              The VeloDrive difference
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              More clarity. Less hassle. Better journeys.
            </h2>

            <p className="mt-5 text-sm leading-7 text-ink-muted sm:text-base">
              We've designed the experience around what matters when choosing
              your next rental car.
            </p>

            <div className="mt-9 space-y-7">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="font-semibold">{benefit.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-ink-muted">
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
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="relative overflow-hidden rounded-3xl bg-[#171717] px-6 py-14 text-white sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-20 h-56 w-56 rounded-full border border-white/10" />

          <div className="relative max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c28a5b]">
              Your next journey awaits
            </span>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              Ready to find your next ride?
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
              Explore our collection and find a car that makes every mile
              worthwhile.
            </p>

            <Link
              to="/cars"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#c28a5b] px-6 py-3.5 text-sm font-semibold text-[#171717] transition hover:bg-[#d6a47f]"
            >
              Explore cars
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
