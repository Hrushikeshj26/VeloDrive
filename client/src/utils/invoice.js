/**
 * Generates a downloadable PDF invoice for a paid booking using jsPDF.
 * jsPDF is imported lazily so it isn't part of the initial page bundle.
 */

const ACCENT = [30, 79, 216];
const INK = [15, 23, 42];
const MUTED = [100, 116, 139];
const BORDER = [203, 213, 225];
const SOFT_BG = [243, 244, 246];
const GREEN = [5, 150, 105];

const formatINR = (value) =>
  `Rs. ${Number(value || 0).toLocaleString("en-IN")}`;

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const shortId = (id) => String(id || "").slice(-8).toUpperCase();

export async function downloadInvoicePdf(booking) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const pageW = 210;
  const pageH = 297;
  const margin = 14;
  const rightX = pageW - margin;

  const estimate = Number(booking.estimatedFare || 0);
  const driverFee = Number(booking.driverFee || 0);
  const baseFare = Math.max(estimate - driverFee, 0);
  const deposit = Number(booking.securityDeposit || 0);
  const totalPaid = estimate + deposit;
  const days = Number(booking.rentalDays || 1);

  const carName = booking.carName || booking.car?.name || "Vehicle";
  const bookingId = booking.bookingId || booking._id || "";
  const paymentId =
    booking.paymentId || booking.razorpayPaymentId || "—";
  const driveLabel =
    booking.driveType === "driver" ? "With driver" : "Self-drive";
  const paidOn =
    booking.paidAt || booking.createdAt || new Date().toISOString();
  const invoiceNo = `INV-${shortId(bookingId)}`;
  const invoiceDate = formatDate(new Date().toISOString());

  // Top accent bar + brand header
  doc.setFillColor(...ACCENT);
  doc.rect(0, 0, pageW, 3.5, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...INK);
  doc.text("VeloDrive", margin, 21);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text("SELF-DRIVE & DRIVER CAR RENTALS", margin, 26.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(...INK);
  doc.text("INVOICE", rightX, 19, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text(invoiceNo, rightX, 24.5, { align: "right" });
  doc.text(`Date: ${invoiceDate}`, rightX, 29, { align: "right" });

  // Divider
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.4);
  doc.line(margin, 34, rightX, 34);

  // Paid / payment status pill
  const isPaid = booking.paymentStatus
    ? booking.paymentStatus === "paid"
    : true;
  doc.setFillColor(...(isPaid ? GREEN : ACCENT));
  doc.roundedRect(margin, 38.5, 26, 7, 1, 1, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(isPaid ? "PAID" : "PAYMENT PENDING", margin + 13, 43.2, {
    align: "center",
  });

  // Two-column info blocks
  let y = 52;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...ACCENT);
  doc.text("BILLED TO", margin, y);
  doc.text("BOOKING DETAILS", 110, y);

  doc.setDrawColor(...BORDER);
  doc.line(margin, y + 2.5, margin + 82, y + 2.5);
  doc.line(110, y + 2.5, rightX, y + 2.5);

  const fitText = (text, maxWidth) => {
    const value = String(text || "—");
    if (doc.getTextWidth(value) <= maxWidth) return value;
    let trimmed = value;
    while (trimmed.length > 1 && doc.getTextWidth(`${trimmed}...`) > maxWidth) {
      trimmed = trimmed.slice(0, -1);
    }
    return `${trimmed}...`;
  };

  const labelValue = (label, value, x, ly, maxWidth = 82) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(label, x, ly);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(fitText(value, maxWidth), x, ly + 4.2);
  };

  // Left: customer
  labelValue("Name", booking.customerName, margin, y + 9);
  labelValue("Email", booking.customerEmail, margin, y + 19.5);
  labelValue("Phone", booking.customerPhone, margin, y + 30);

  // Right: booking
  labelValue("Booking ID", bookingId, 110, y + 9, 72);
  labelValue("Payment ID", paymentId, 110, y + 19.5, 72);
  labelValue("Booked on", formatDate(booking.createdAt || paidOn), 110, y + 30, 72);

  // Vehicle & trip box
  y = 93;
  doc.setFillColor(...SOFT_BG);
  doc.roundedRect(margin, y, rightX - margin, 42, 1.5, 1.5, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...ACCENT);
  doc.text("VEHICLE & TRIP", margin + 5, y + 6.5);

  const col1 = margin + 5;
  const col2 = 110;
  const detail = (label, value, x, ly) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(label, x, ly);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(String(value || "—"), x, ly + 4.2);
  };

  detail("Vehicle", carName, col1, y + 13.5);
  detail("Drive option", driveLabel, col2, y + 13.5);
  detail("Pickup", formatDate(booking.pickupDate), col1, y + 23.5);
  detail("Return", formatDate(booking.returnDate), col2, y + 23.5);
  detail(
    "Pickup hub",
    booking.pickupHub,
    col1,
    y + 33
  );
  detail("Drop-off hub", booking.dropHub, col2, y + 33);

  // Duration line under trip box
  y = 141;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text(`Rental duration: ${days} day${days > 1 ? "s" : ""}`, margin, y);

  // Charges table
  y = 148;
  doc.setFillColor(...INK);
  doc.rect(margin, y, rightX - margin, 9, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text("DESCRIPTION", margin + 4, y + 5.8);
  doc.text("QTY", 126, y + 5.8, { align: "right" });
  doc.text("RATE", 160, y + 5.8, { align: "right" });
  doc.text("AMOUNT", rightX - 4, y + 5.8, { align: "right" });

  let rowY = y + 9;
  const rowH = 10;
  let rowIndex = 0;

  const addRow = (description, qty, rate, amount) => {
    if (rowIndex % 2 === 1) {
      doc.setFillColor(...SOFT_BG);
      doc.rect(margin, rowY, rightX - margin, rowH, "F");
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...INK);
    doc.text(description, margin + 4, rowY + 6.3);
    doc.text(String(qty), 126, rowY + 6.3, { align: "right" });
    doc.text(rate, 160, rowY + 6.3, { align: "right" });
    doc.text(amount, rightX - 4, rowY + 6.3, { align: "right" });

    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.2);
    doc.line(margin, rowY + rowH, rightX, rowY + rowH);

    rowY += rowH;
    rowIndex += 1;
  };

  addRow(
    `${carName} rental (${days} day${days > 1 ? "s" : ""})`,
    `${days} day${days > 1 ? "s" : ""}`,
    formatINR(days > 0 ? baseFare / days : baseFare),
    formatINR(baseFare)
  );

  if (driverFee > 0) {
    addRow(
      "Professional driver service",
      `${days} day${days > 1 ? "s" : ""}`,
      formatINR(days > 0 ? driverFee / days : driverFee),
      formatINR(driverFee)
    );
  }

  addRow(
    "Refundable security deposit",
    "1",
    formatINR(deposit),
    formatINR(deposit)
  );

  // Totals summary on the right
  let totalY = rowY + 6;
  const summaryLeft = 118;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...MUTED);
  doc.text("Estimated fare", summaryLeft, totalY);
  doc.setTextColor(...INK);
  doc.text(formatINR(estimate), rightX - 4, totalY, { align: "right" });

  totalY += 6;
  doc.setTextColor(...MUTED);
  doc.text("Security deposit (refundable)", summaryLeft, totalY);
  doc.setTextColor(...INK);
  doc.text(formatINR(deposit), rightX - 4, totalY, { align: "right" });

  totalY += 3.5;
  doc.setDrawColor(...BORDER);
  doc.line(summaryLeft, totalY, rightX, totalY);

  totalY += 7;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text(isPaid ? "Total Paid" : "Total Payable", summaryLeft, totalY);
  doc.setTextColor(...ACCENT);
  doc.text(formatINR(totalPaid), rightX - 4, totalY, { align: "right" });

  // Payment details strip
  let noteY = Math.max(rowY, totalY) + 14;
  doc.setDrawColor(...BORDER);
  doc.line(margin, noteY - 4, rightX, noteY - 4);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...ACCENT);
  doc.text("PAYMENT INFORMATION", margin, noteY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text(
    `Payment status: ${isPaid ? "Paid" : "Pending"}    |    Method: ${
      booking.demoMode || String(paymentId).startsWith("pay_demo_")
        ? "Demo payment (Razorpay keys not configured)"
        : "Razorpay"
    }`,
    margin,
    noteY + 5.5
  );
  doc.text(
    `Payment reference: ${paymentId}    |    Paid on: ${formatDate(paidOn)}`,
    margin,
    noteY + 10.5
  );

  // Notes box
  noteY += 20;
  doc.setFillColor(...SOFT_BG);
  doc.roundedRect(margin, noteY, rightX - margin, 27, 1.5, 1.5, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...INK);
  doc.text("NOTES", margin + 5, noteY + 6.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  const notes = [
    "1. The security deposit is refundable after the vehicle is returned and inspected.",
    "2. This invoice is computer-generated and does not require a signature.",
    "3. Please carry a valid driving licence and government ID during pickup.",
  ];
  notes.forEach((line, i) => {
    doc.text(line, margin + 5, noteY + 12.5 + i * 4.5);
  });

  // Footer
  doc.setDrawColor(...BORDER);
  doc.line(margin, pageH - 18, rightX, pageH - 18);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...INK);
  doc.text("VeloDrive", margin, pageH - 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED);
  doc.text(
    "Belagavi, Karnataka  •  support@velodrive.com",
    margin,
    pageH - 8
  );
  doc.text(invoiceNo, rightX, pageH - 12, { align: "right" });

  const fileShort = shortId(bookingId) || Date.now();
  doc.save(`VeloDrive-Invoice-${fileShort}.pdf`);
}
