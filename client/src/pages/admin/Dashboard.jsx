import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Car,
  ClipboardList,
  IndianRupee,
  PlusCircle,
} from "lucide-react";
import { fetchAllEnquiries, fetchCars } from "../../services/api.js";
import { CornerMarks, Eyebrow } from "../../components/common/Blueprint.jsx";

const STATUS_STYLES = {
  pending:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  approved:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  rejected: "border-red-500/30 bg-red-500/10 text-red-600",
  completed: "border-border bg-surface-elevated text-ink-muted",
};

const formatINR = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
};

export default function Dashboard() {
  const [cars, setCars] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load fleet + enquiries together so the dashboard reflects real MongoDB data.
  useEffect(() => {
    let active = true;

    Promise.all([fetchCars(), fetchAllEnquiries()])
      .then(([carsData, enquiriesData]) => {
        if (!active) return;
        setCars(carsData.data || []);
        setEnquiries(enquiriesData.enquiries || []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load dashboard data.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const totalCars = cars.length;
    const availableCars = cars.filter((car) => car.isAvailable).length;
    const pendingCount = enquiries.filter((e) => e.status === "pending").length;

    // Total money collected from all paid bookings (fare + deposit).
    const collected = enquiries
      .filter((e) => e.paymentStatus === "paid")
      .reduce(
        (sum, e) =>
          sum + Number(e.estimatedFare || 0) + Number(e.securityDeposit || 0),
        0
      );

    return [
      {
        label: "Total Fleet",
        value: totalCars,
        sub: `${availableCars} available now`,
        icon: Car,
      },
      {
        label: "Pending Enquiries",
        value: pendingCount,
        sub: "Needs review",
        icon: ClipboardList,
      },
      {
        label: "Payments Collected",
        value: formatINR(collected),
        sub: "From paid bookings",
        icon: IndianRupee,
      },
    ];
  }, [cars, enquiries]);

  const recentEnquiries = enquiries.slice(0, 5);

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        {/* Header */}
        <div className="flex flex-col gap-5 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Admin Console</Eyebrow>
            <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Dashboard
            </h1>
            <p className="mt-2 text-base text-ink-muted">
              Manage your VeloDrive fleet and review incoming booking requests.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin/cars"
              className="rounded-md border border-border bg-surface px-5 py-3 text-base font-medium text-ink transition hover:border-accent/50 hover:bg-bg"
            >
              Manage Cars
            </Link>
            <Link
              to="/admin/add-car"
              className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 text-base font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover"
            >
              <PlusCircle size={18} />
              Add Car
            </Link>
          </div>
        </div>

        {loading && (
          <div className="mt-8 space-y-5" aria-label="Loading dashboard">
            <div className="grid gap-5 sm:grid-cols-3">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-40 animate-pulse border border-border bg-surface"
                />
              ))}
            </div>
            <div className="h-72 animate-pulse border border-border bg-surface" />
          </div>
        )}

        {error && (
          <p className="mt-8 border border-red-500/30 bg-red-500/10 p-5 text-base text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            {/* KPI Cards */}
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {stats.map(({ label, value, sub, icon: Icon }) => (
                <article
                  key={label}
                  className="relative border border-border bg-surface p-6 transition-colors hover:border-accent/50"
                >
                  <CornerMarks />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-ink-muted">
                        {label}
                      </p>
                      <p className="mt-3 font-mono text-3xl font-semibold tracking-tight text-ink lg:text-4xl">
                        {value}
                      </p>
                      <p className="mt-1.5 text-sm text-ink-subtle">{sub}</p>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent">
                      <Icon size={20} />
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Recent Enquiries */}
            <section className="mt-8 overflow-hidden rounded-md border border-border bg-surface">
              <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-5">
                <h2 className="text-xl font-semibold tracking-tight">
                  Recent Enquiries
                </h2>
                <Link
                  to="/admin/enquiries"
                  className="inline-flex items-center gap-1 text-base font-medium text-accent transition hover:text-accent-hover"
                >
                  View all
                  <ArrowUpRight size={17} />
                </Link>
              </div>

              {recentEnquiries.length === 0 ? (
                <div className="flex flex-col items-center px-6 py-12 text-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-bg text-accent">
                    <ClipboardList size={20} />
                  </span>
                  <p className="mt-3 text-base text-ink-subtle">
                    No booking enquiries yet.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-base">
                    <thead className="border-b border-border bg-bg font-mono text-xs uppercase tracking-wide text-ink-subtle">
                      <tr>
                        <th className="px-6 py-3.5 font-medium">ID</th>
                        <th className="px-6 py-3.5 font-medium">Customer</th>
                        <th className="px-6 py-3.5 font-medium">Vehicle</th>
                        <th className="px-6 py-3.5 font-medium">Dates</th>
                        <th className="px-6 py-3.5 font-medium">Amount</th>
                        <th className="px-6 py-3.5 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {recentEnquiries.map((row) => {
                        const total =
                          Number(row.estimatedFare || 0) +
                          Number(row.securityDeposit || 0);
                        return (
                          <tr key={row._id} className="hover:bg-bg/60">
                            <td className="px-6 py-4 font-mono text-sm text-ink-subtle">
                              #{row._id.slice(-6).toUpperCase()}
                            </td>
                            <td className="px-6 py-4 font-medium">
                              {row.customerName || row.user?.name || "—"}
                            </td>
                            <td className="px-6 py-4 text-ink-muted">
                              {row.car?.name || "—"}
                              <span className="mt-0.5 block font-mono text-[11px] text-ink-subtle">
                                {row.driveType === "driver"
                                  ? "With driver"
                                  : "Self-drive"}
                              </span>
                            </td>
                            <td className="px-6 py-4 font-mono text-sm text-ink-muted">
                              {formatDate(row.pickupDate)} –{" "}
                              {formatDate(row.returnDate)}
                            </td>
                            <td className="px-6 py-4 font-mono font-semibold">
                              {formatINR(total)}
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`rounded-sm border px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider ${
                                  STATUS_STYLES[row.status] ||
                                  "border-border bg-surface-elevated text-ink-muted"
                                }`}
                              >
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
