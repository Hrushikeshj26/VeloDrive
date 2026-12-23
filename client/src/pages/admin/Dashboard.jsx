import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Car,
  ClipboardList,
  IndianRupee,
  PlusCircle,
} from "lucide-react";
import { carsData } from "../../services/cars.js";

const MOCK_RECENT_ENQUIRIES = [
  {
    id: "VD-4821",
    customer: "Aarav Kulkarni",
    car: "Mahindra Thar 4x4 Convertible",
    dates: "Dec 24 – Dec 26",
    fare: 7000,
    status: "pending",
  },
  {
    id: "VD-4819",
    customer: "Sneha Patil",
    car: "Maruti Suzuki Swift ZXi",
    dates: "Dec 25 – Dec 27",
    fare: 2400,
    status: "approved",
  },
  {
    id: "VD-4814",
    customer: "Rohan Desai",
    car: "Honda City ZX CVT",
    dates: "Dec 20 – Dec 22",
    fare: 4400,
    status: "completed",
  },
];

const STATUS_STYLES = {
  pending: "bg-amber-500/15 text-amber-500",
  approved: "bg-emerald-500/15 text-emerald-500",
  rejected: "bg-red-500/15 text-red-500",
  completed: "bg-surface-elevated text-ink-muted",
};

export default function Dashboard() {
  const totalCars = carsData.length;
  const availableCars = carsData.filter((c) => c.isAvailable).length;
  const pendingCount = MOCK_RECENT_ENQUIRIES.filter(
    (e) => e.status === "pending"
  ).length;

  const stats = [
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
      label: "Est. Monthly Revenue",
      value: "₹84,500",
      sub: "Demo placeholder",
      icon: IndianRupee,
    },
  ];

  return (
    <main className="min-h-screen bg-bg text-ink transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Admin Console
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              Dashboard
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Manage your VeloDrive fleet and review incoming booking requests.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin/cars"
              className="rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-surface-elevated"
            >
              Manage Cars
            </Link>
            <Link
              to="/admin/add-car"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition hover:bg-accent-hover"
            >
              <PlusCircle size={16} />
              Add Car
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {stats.map(({ label, value, sub, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-ink-muted">
                  {label}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Icon size={18} />
                </span>
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight">{value}</p>
              <p className="mt-1 text-xs text-ink-subtle">{sub}</p>
            </div>
          ))}
        </div>

        {/* Recent Enquiries */}
        <section className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 className="text-base font-semibold">Recent Enquiries</h2>
            <Link
              to="/admin/enquiries"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
            >
              View all
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-bg text-xs uppercase text-ink-subtle">
                <tr>
                  <th className="px-6 py-3 font-medium">ID</th>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium">Vehicle</th>
                  <th className="px-6 py-3 font-medium">Dates</th>
                  <th className="px-6 py-3 font-medium">Est. Fare</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_RECENT_ENQUIRIES.map((row) => (
                  <tr key={row.id} className="hover:bg-bg/60">
                    <td className="px-6 py-4 font-mono text-xs text-ink-subtle">
                      {row.id}
                    </td>
                    <td className="px-6 py-4 font-medium">{row.customer}</td>
                    <td className="px-6 py-4 text-ink-muted">{row.car}</td>
                    <td className="px-6 py-4 text-ink-muted">{row.dates}</td>
                    <td className="px-6 py-4 font-semibold">
                      ₹{row.fare.toLocaleString("en-IN")}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                          STATUS_STYLES[row.status]
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
