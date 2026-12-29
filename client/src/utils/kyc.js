/**
 * Client-side KYC validation helpers. These mirror server/utils/kyc.js so the
 * user gets instant feedback; the server still re-validates every request.
 */

export const normalizeAadhaar = (value) =>
  String(value ?? "").replace(/[\s-]/g, "");

export const isValidAadhaar = (value) =>
  /^[2-9]\d{11}$/.test(normalizeAadhaar(value));

export const normalizeDrivingLicense = (value) =>
  String(value ?? "")
    .toUpperCase()
    .replace(/[\s-]/g, "");

export const isValidDrivingLicense = (value) =>
  /^[A-Z]{2}\d{13}$/.test(normalizeDrivingLicense(value));

// Formats a clean Aadhaar input as "XXXX XXXX XXXX" for easier reading while
// keeping only digits in state.
export const formatAadhaarInput = (value) =>
  normalizeAadhaar(value).replace(/\D/g, "").slice(0, 12);

export const formatDrivingLicenseInput = (value) =>
  String(value ?? "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 15);
