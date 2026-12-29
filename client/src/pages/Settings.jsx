import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  CalendarCheck,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  Phone,
  Save,
  ShieldCheck,
  User,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { changeUserPassword } from "../services/api.js";
import {
  normalizeAadhaar,
  isValidAadhaar,
  normalizeDrivingLicense,
  isValidDrivingLicense,
  formatAadhaarInput,
  formatDrivingLicenseInput,
} from "../utils/kyc.js";
import { CornerMarks, Eyebrow } from "../components/common/Blueprint.jsx";

const PREFERENCE_ITEMS = [
  {
    key: "emailUpdates",
    title: "Email updates",
    description: "Receive booking confirmations and payment updates by email.",
  },
  {
    key: "smsAlerts",
    title: "SMS alerts",
    description: "Get important trip updates and reminders on your phone.",
  },
  {
    key: "bookingReminders",
    title: "Booking reminders",
    description: "Remind me before pickup and return dates.",
  },
  {
    key: "promotionalOffers",
    title: "Promotional offers",
    description: "Send me occasional deals, discounts and new fleet alerts.",
  },
];

const DEFAULT_SETTINGS = {
  emailUpdates: true,
  smsAlerts: false,
  bookingReminders: true,
  promotionalOffers: false,
};

// Small reusable switch used for notification preferences.
function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
        checked ? "border-accent bg-accent" : "border-border bg-surface-elevated"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-surface shadow transition-transform ${
          checked ? "translate-x-5.5" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default function Settings() {
  const { user, updateProfile } = useAuth();

  // ---- Profile form ----
  const [profile, setProfile] = useState(() => ({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    aadhaarNumber: user?.aadhaarNumber || "",
    drivingLicenseNumber: user?.drivingLicenseNumber || "",
  }));
  const [savingProfile, setSavingProfile] = useState(false);

  // ---- Notification preferences ----
  const [preferences, setPreferences] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...(user?.settings || {}),
  }));
  const [savingPreferences, setSavingPreferences] = useState(false);

  // ---- Password form ----
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswords, setShowPasswords] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  const handleProfileChange = (e) => {
    setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    const normalizedAadhaar = normalizeAadhaar(profile.aadhaarNumber);
    if (normalizedAadhaar && !isValidAadhaar(normalizedAadhaar)) {
      toast.error(
        "Aadhaar number must be 12 digits and cannot start with 0 or 1"
      );
      return;
    }

    const normalizedLicense = normalizeDrivingLicense(
      profile.drivingLicenseNumber
    );
    if (normalizedLicense && !isValidDrivingLicense(normalizedLicense)) {
      toast.error(
        "Driving licence must be 15 characters, e.g. KA0120230001234"
      );
      return;
    }

    setSavingProfile(true);
    try {
      await updateProfile({
        name: profile.name.trim(),
        email: profile.email.trim(),
        phone: profile.phone.trim(),
        aadhaarNumber: normalizedAadhaar,
        drivingLicenseNumber: normalizedLicense,
      });
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err.message || "Could not update profile");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePreferenceToggle = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  };

  const handlePreferencesSubmit = async (e) => {
    e.preventDefault();
    setSavingPreferences(true);
    try {
      await updateProfile({ settings: preferences });
      toast.success("Preferences saved");
    } catch (err) {
      toast.error(err.message || "Could not save preferences");
    } finally {
      setSavingPreferences(false);
    }
  };

  const handlePasswordChange = (e) => {
    setPasswords((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (passwords.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters long");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error("New password and confirm password do not match");
      return;
    }

    setSavingPassword(true);
    try {
      await changeUserPassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      toast.success("Password updated successfully");
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      toast.error(err.message || "Could not update password");
    } finally {
      setSavingPassword(false);
    }
  };

  const fieldClass =
    "w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-accent focus:ring-2 focus:ring-ring-accent/25";

  return (
    <main className="bg-bg mx-4 text-ink sm:mx-8 lg:mx-50">
      <div className="px-5 py-10 sm:px-8 lg:py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="mt-5 mb-8 border-b border-border pb-7">
          <Eyebrow>Your Account</Eyebrow>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl">
            Settings
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Manage your personal details, notification preferences and password.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left column: profile + security */}
          <div className="space-y-6 lg:col-span-7">
            {/* Profile */}
            <section className="relative border border-border bg-surface p-6 sm:p-7">
              <CornerMarks />

              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-border bg-accent/10 font-mono text-lg font-bold text-accent">
                  {initials}
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold">Profile details</h2>
                  <p className="truncate font-mono text-[11px] text-ink-muted">
                    {user?.email}
                  </p>
                </div>
              </div>

              <form onSubmit={handleProfileSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="settings-name"
                    className="mb-1.5 flex items-center gap-1.5 text-sm font-medium"
                  >
                    <User size={15} className="text-accent" />
                    Full Name
                  </label>
                  <input
                    id="settings-name"
                    name="name"
                    type="text"
                    required
                    value={profile.name}
                    onChange={handleProfileChange}
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="settings-email"
                      className="mb-1.5 flex items-center gap-1.5 text-sm font-medium"
                    >
                      <Mail size={15} className="text-accent" />
                      Email Address
                    </label>
                    <input
                      id="settings-email"
                      name="email"
                      type="email"
                      required
                      value={profile.email}
                      onChange={handleProfileChange}
                      placeholder="you@example.com"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="settings-phone"
                      className="mb-1.5 flex items-center gap-1.5 text-sm font-medium"
                    >
                      <Phone size={15} className="text-accent" />
                      Phone Number
                    </label>
                    <input
                      id="settings-phone"
                      name="phone"
                      type="tel"
                      required
                      value={profile.phone}
                      onChange={handleProfileChange}
                      placeholder="9876543210"
                      className={fieldClass}
                    />
                  </div>
                </div>

                {/* KYC details used for rental verification */}
                <div className="border-t border-border pt-4">
                  <h3 className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                    <ShieldCheck size={15} className="text-accent" />
                    KYC details
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-ink-muted">
                    Aadhaar and driving licence are required when booking a
                    car. They are saved to your account for future bookings.
                  </p>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="settings-aadhaar"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Aadhaar Number
                      </label>
                      <input
                        id="settings-aadhaar"
                        name="aadhaarNumber"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        value={profile.aadhaarNumber}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            aadhaarNumber: formatAadhaarInput(e.target.value),
                          }))
                        }
                        placeholder="123456789012"
                        maxLength={12}
                        className={`${fieldClass} font-mono tracking-wider placeholder:tracking-normal`}
                      />
                      <p className="mt-1.5 font-mono text-[10px] text-ink-subtle">
                        12 digits, cannot start with 0 or 1
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="settings-driving-license"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Driving Licence Number
                      </label>
                      <input
                        id="settings-driving-license"
                        name="drivingLicenseNumber"
                        type="text"
                        autoComplete="off"
                        value={profile.drivingLicenseNumber}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            drivingLicenseNumber: formatDrivingLicenseInput(
                              e.target.value
                            ),
                          }))
                        }
                        placeholder="KA0120230001234"
                        maxLength={15}
                        className={`${fieldClass} font-mono`}
                      />
                      <p className="mt-1.5 font-mono text-[10px] text-ink-subtle">
                        15 characters, e.g. KA0120230001234
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end border-t border-border pt-4">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Save size={16} />
                    {savingProfile ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </section>

            {/* Password */}
            <section className="rounded-md border border-border bg-surface p-6 sm:p-7">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg text-accent">
                  <LockKeyhole size={18} />
                </span>
                <div>
                  <h2 className="text-lg font-semibold">Change password</h2>
                  <p className="text-sm text-ink-muted">
                    Use at least 6 characters for a strong password.
                  </p>
                </div>
              </div>

              <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="settings-current-password"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Current Password
                  </label>
                  <input
                    id="settings-current-password"
                    name="currentPassword"
                    type={showPasswords ? "text" : "password"}
                    required
                    value={passwords.currentPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter current password"
                    className={fieldClass}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="settings-new-password"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      New Password
                    </label>
                    <input
                      id="settings-new-password"
                      name="newPassword"
                      type={showPasswords ? "text" : "password"}
                      required
                      value={passwords.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="New password"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="settings-confirm-password"
                      className="mb-1.5 block text-sm font-medium"
                    >
                      Confirm New Password
                    </label>
                    <input
                      id="settings-confirm-password"
                      name="confirmPassword"
                      type={showPasswords ? "text" : "password"}
                      required
                      value={passwords.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Repeat new password"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => setShowPasswords((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition hover:text-ink"
                  >
                    {showPasswords ? <EyeOff size={16} /> : <Eye size={16} />}
                    {showPasswords ? "Hide passwords" : "Show passwords"}
                  </button>

                  <button
                    type="submit"
                    disabled={savingPassword}
                    className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <KeyRound size={16} />
                    {savingPassword ? "Updating..." : "Update Password"}
                  </button>
                </div>
              </form>
            </section>
          </div>

          {/* Right column: preferences + links */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-md border border-border bg-surface p-6 sm:p-7">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-bg text-accent">
                  <Bell size={18} />
                </span>
                <div>
                  <h2 className="text-lg font-semibold">Preferences</h2>
                  <p className="text-sm text-ink-muted">
                    Choose what updates you want to receive.
                  </p>
                </div>
              </div>

              <form onSubmit={handlePreferencesSubmit} className="mt-2">
                <div className="divide-y divide-border">
                  {PREFERENCE_ITEMS.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-start justify-between gap-4 py-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-5 text-ink-muted">
                          {item.description}
                        </p>
                      </div>
                      <ToggleSwitch
                        checked={Boolean(preferences[item.key])}
                        onChange={(value) =>
                          handlePreferenceToggle(item.key, value)
                        }
                        label={item.title}
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={savingPreferences}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:border-accent-hover hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <ShieldCheck size={16} />
                  {savingPreferences ? "Saving..." : "Save Preferences"}
                </button>
              </form>
            </section>

            <section className="rounded-md border border-border bg-surface p-6">
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-subtle">
                Quick links
              </h2>
              <div className="mt-3 flex flex-col gap-2">
                <Link
                  to="/my-bookings"
                  className="flex items-center gap-2.5 rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50 hover:bg-surface-elevated"
                >
                  <CalendarCheck size={16} className="text-accent" />
                  View My Bookings
                </Link>
                <Link
                  to="/cars"
                  className="flex items-center gap-2.5 rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50 hover:bg-surface-elevated"
                >
                  <ShieldCheck size={16} className="text-accent" />
                  Explore Cars
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
