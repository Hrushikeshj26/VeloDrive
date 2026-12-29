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
import { CornerMarks, Eyebrow } from "../components/common/Blueprint.jsx";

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
    <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
      {/* Hero */}
      <section className="relative border-b border-border bp-grid px-5 py-12 sm:px-8 lg:py-16">
        <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5">
              <span className="h-1.5 w-1.5 bg-accent" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-muted">
                About VeloDrive
              </span>
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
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
                className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
              >
                Explore our cars
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent/50 hover:bg-surface-elevated"
              >
                Get in touch
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="relative border border-border bg-surface p-3">
            <CornerMarks />
            <div className="overflow-hidden border border-border bg-surface-elevated">
              <img
                src="https://imgs.search.brave.com/crmrD7xN4Qbl4XLIbOF-KGVAjxwHGE-A469Ey7CIe3k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dC5hdXRvY2FyaW5k/aWEuY29tL3N0YXRp/Yy9ob21lcGFnZS1j/YXJvdXNlbC8yMDI2/MTExOF8wNjIyNDhf/ZjQzYWJlNjMucG5n/P3c9NzI4JnE9NzUm/Zm09YXV0bw"
                alt="Car on an open road"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
              <span className="inline-flex items-center gap-2 text-ink-muted">
                <Route size={14} className="text-accent" />
                Starts with the right ride.
              </span>
              <span>Fig. 01</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-5 py-14 sm:px-8">
        <div className="relative grid border border-border bg-surface bp-grid lg:grid-cols-2">
          <CornerMarks />
          <div className="p-6 sm:p-8 lg:p-10">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-3 max-w-md text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Making every drive feel simpler.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-ink-muted">
              We’re building a rental experience that feels clear from the first
              search to the moment you pick up the keys.
            </p>
          </div>

          <div className="space-y-4 border-t border-border p-6 text-sm leading-7 text-ink-muted sm:p-8 lg:border-t-0 lg:border-l lg:p-10 sm:text-base">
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
          <Eyebrow>What matters to us</Eyebrow>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            The values behind every drive.
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink-muted sm:text-base">
            A good rental experience starts with the little things done right.
          </p>
        </div>

        <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <article
                key={value.title}
                className="bg-surface p-6 transition-colors duration-200 hover:bg-bg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg text-accent">
                    <Icon size={20} />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-ink-subtle">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-semibold text-ink">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 pb-14 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative border border-border bg-surface p-3">
            <CornerMarks />
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85"
              alt="Interior of a modern car"
              className="aspect-[4/3] w-full border border-border object-cover"
            />
          </div>

          <div>
            <Eyebrow>The VeloDrive difference</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              More clarity. Less hassle. Better journeys.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-ink-muted sm:text-base">
              We've designed the experience around what matters when choosing
              your next rental car.
            </p>

            <div className="mt-7 divide-y divide-border border-y border-border">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="flex gap-4 py-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-accent">
                      <Icon size={19} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-ink">
                        {benefit.title}
                      </h3>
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
        <div className="relative overflow-hidden border border-ink bg-ink px-6 py-10 text-bg bp-grid-dark sm:px-10 sm:py-12">
          <CornerMarks className="text-bg/40" />

          <div className="relative max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bg/60">
              Your next journey awaits
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-bg sm:text-4xl">
              Ready to find your next ride?
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-bg/70 sm:text-base">
              Explore our collection and find a car that makes every mile
              worthwhile.
            </p>

            <Link
              to="/cars"
              className="mt-7 inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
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
