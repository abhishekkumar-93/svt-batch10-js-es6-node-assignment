// ============================================================
// Q8. Payment Status Checking System
// Concepts: Conditional Statements, Functions, Objects
// ============================================================

// Payment records database
const payments = [
  { paymentId: "PAY001", orderId: "ORD101", customer: "Aarav Sharma",  amount: 4999,  method: "UPI",         status: "success",  date: "2024-12-01" },
  { paymentId: "PAY002", orderId: "ORD102", customer: "Priya Singh",   amount: 1299,  method: "Credit Card", status: "pending",  date: "2024-12-05" },
  { paymentId: "PAY003", orderId: "ORD103", customer: "Rajan Mehta",   amount: 799,   method: "Debit Card",  status: "failed",   date: "2024-12-06" },
  { paymentId: "PAY004", orderId: "ORD104", customer: "Sneha Patel",   amount: 2499,  method: "Net Banking", status: "refunded", date: "2024-12-03" },
  { paymentId: "PAY005", orderId: "ORD105", customer: "Vikram Verma",  amount: 599,   method: "UPI",         status: "success",  date: "2024-12-07" },
  { paymentId: "PAY006", orderId: "ORD106", customer: "Anjali Kumar",  amount: 3499,  method: "Wallet",      status: "on_hold",  date: "2024-12-04" },
];

// Get details based on payment status
function getPaymentStatusDetails(status) {
  if (status === "success") {
    return {
      icon: "✅",
      label: "PAYMENT SUCCESSFUL",
      message: "Your payment was processed successfully.",
      action: "Your order is confirmed. Check your email for invoice.",
    };
  } else if (status === "pending") {
    return {
      icon: "🕐",
      label: "PAYMENT PENDING",
      message: "Your payment is being processed.",
      action: "Please wait. Do NOT retry. You will receive confirmation soon.",
    };
  } else if (status === "failed") {
    return {
      icon: "❌",
      label: "PAYMENT FAILED",
      message: "Your payment could not be processed.",
      action: "Please retry with a different payment method or contact your bank.",
    };
  } else if (status === "refunded") {
    return {
      icon: "🔁",
      label: "PAYMENT REFUNDED",
      message: "Your refund has been initiated.",
      action: "Amount will be credited within 5-7 business days.",
    };
  } else if (status === "on_hold") {
    return {
      icon: "⏸️",
      label: "PAYMENT ON HOLD",
      message: "Your payment is on hold due to verification.",
      action: "Our team is reviewing your transaction. Contact support if not resolved in 24hrs.",
    };
  } else {
    return {
      icon: "❓",
      label: "UNKNOWN STATUS",
      message: "Payment status could not be determined.",
      action: "Please contact customer support.",
    };
  }
}

// Check a single payment by ID
function checkPaymentStatus(paymentId) {
  const payment = payments.find((p) => p.paymentId === paymentId);

  if (!payment) {
    console.log(`\n❌ Payment ID "${paymentId}" not found.`);
    return;
  }

  const details = getPaymentStatusDetails(payment.status);

  console.log("\n╔══════════════════════════════════════════════╗");
  console.log(`   ${details.icon} ${details.label}`);
  console.log("╠══════════════════════════════════════════════╣");
  console.log(`   Payment ID : ${payment.paymentId}`);
  console.log(`   Order ID   : ${payment.orderId}`);
  console.log(`   Customer   : ${payment.customer}`);
  console.log(`   Amount     : ₹${payment.amount}`);
  console.log(`   Method     : ${payment.method}`);
  console.log(`   Date       : ${payment.date}`);
  console.log("╠══════════════════════════════════════════════╣");
  console.log(`   📌 ${details.message}`);
  console.log(`   ➡️  ${details.action}`);
  console.log("╚══════════════════════════════════════════════╝");
}

// Show all payments summary
function showPaymentSummary() {
  console.log("\n💳 ALL PAYMENTS SUMMARY");
  console.log("────────────────────────────────────────────────────────────────────");
  console.log(`${"Payment ID".padEnd(12)} ${"Customer".padEnd(18)} ${"Amount".padEnd(10)} ${"Method".padEnd(15)} Status`);
  console.log("────────────────────────────────────────────────────────────────────");

  let totalSuccessful = 0;
  payments.forEach((p) => {
    const { icon } = getPaymentStatusDetails(p.status);
    if (p.status === "success") totalSuccessful += p.amount;
    console.log(
      `${p.paymentId.padEnd(12)} ${p.customer.padEnd(18)} ₹${String(p.amount).padEnd(9)} ${p.method.padEnd(15)} ${icon} ${p.status.toUpperCase()}`
    );
  });

  console.log("────────────────────────────────────────────────────────────────────");
  console.log(`💰 Total Revenue (Successful Payments): ₹${totalSuccessful}`);
}

// ---- Test Cases ----
showPaymentSummary();
checkPaymentStatus("PAY001"); // Success
checkPaymentStatus("PAY003"); // Failed
checkPaymentStatus("PAY004"); // Refunded
checkPaymentStatus("PAY006"); // On Hold
checkPaymentStatus("PAY999"); // Not found
