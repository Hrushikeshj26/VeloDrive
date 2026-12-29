/**
 * Shared normalization / validation helpers for customer KYC details
 * (Aadhaar number and driving licence number). Used by both the profile API
 * and the booking/payment API so both enforce the same rules.
 */

// Aadhaar is 12 digits and cannot start with 0 or 1 (UIDAI rule).
export const normalizeAadhaar = (value) =>
  String(value ?? "").replace(/[\s-]/g, "");

export const isValidAadhaar = (value) =>
  /^[2-9]\d{11}$/.test(normalizeAadhaar(value));

// Indian driving licence format used here: 2 state letters + 13 digits,
// e.g. KA0120230001234. Spaces and hyphens are stripped before validation.
export const normalizeDrivingLicense = (value) =>
  String(value ?? "")
    .toUpperCase()
    .replace(/[\s-]/g, "");

export const isValidDrivingLicense = (value) =>
  /^[A-Z]{2}\d{13}$/.test(normalizeDrivingLicense(value));
