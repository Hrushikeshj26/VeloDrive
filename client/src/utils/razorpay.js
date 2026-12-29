/**
 * Loads the Razorpay Checkout script on demand (only when the user clicks Pay).
 * Returns a Promise so we can `await loadRazorpayScript()` before using
 * `window.Razorpay`.
 */
export function loadRazorpayScript() {
  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () =>
      reject(
        new Error(
          "Could not load Razorpay Checkout. Check your internet connection and try again."
        )
      );
    document.body.appendChild(script);
  });
}
