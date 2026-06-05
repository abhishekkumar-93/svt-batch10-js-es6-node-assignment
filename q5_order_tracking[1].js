// ============================================================
// Q5. Order Status Tracking System
// Concepts: Conditional Statements, Functions, Variables
// ============================================================

// Order database
const orders = [
  { orderId: "ORD001", customer: "Aarav Sharma",  product: "Wireless Headphones", status: "delivered",  date: "2024-12-01" },
  { orderId: "ORD002", customer: "Priya Singh",   product: "Laptop Stand",        status: "shipped",    date: "2024-12-05" },
  { orderId: "ORD003", customer: "Rajan Mehta",   product: "Mechanical Keyboard", status: "processing", date: "2024-12-06" },
  { orderId: "ORD004", customer: "Sneha Patel",   product: "USB Hub",             status: "cancelled",  date: "2024-12-03" },
  { orderId: "ORD005", customer: "Vikram Verma",  product: "Office Chair",        status: "pending",    date: "2024-12-07" },
  { orderId: "ORD006", customer: "Anjali Kumar",  product: "Monitor 27\"",        status: "returned",   date: "2024-11-28" },
];

// Get status details (icon, message, next step)
function getStatusDetails(status) {
  if (status === "pending") {
    return {
      icon: "🕐",
      message: "Your order has been placed and is awaiting confirmation.",
      nextStep: "We will confirm your order shortly.",
    };
  } else if (status === "processing") {
    return {
      icon: "⚙️",
      message: "Your order is being processed and packed.",
      nextStep: "Expected to ship within 1-2 business days.",
    };
  } else if (status === "shipped") {
    return {
      icon: "🚚",
      message: "Your order is on the way!",
      nextStep: "Expected delivery within 3-5 business days.",
    };
  } else if (status === "delivered") {
    return {
      icon: "✅",
      message: "Your order has been successfully delivered.",
      nextStep: "Enjoy your product! Rate us if you liked the experience.",
    };
  } else if (status === "cancelled") {
    return {
      icon: "❌",
      message: "Your order has been cancelled.",
      nextStep: "If amount was deducted, refund will be processed in 5-7 days.",
    };
  } else if (status === "returned") {
    return {
      icon: "🔁",
      message: "Your return request has been initiated.",
      nextStep: "Refund will be processed once the item is received.",
    };
  } else {
    return {
      icon: "❓",
      message: "Unknown order status.",
      nextStep: "Please contact support.",
    };
  }
}

// Track a specific order by ID
function trackOrder(orderId) {
  const order = orders.find((o) => o.orderId === orderId);

  if (!order) {
    console.log(`\n❌ Order ID "${orderId}" not found. Please check your order ID.`);
    return;
  }

  const details = getStatusDetails(order.status);

  console.log("\n┌─────────────────────────────────────────┐");
  console.log(`   ${details.icon}  ORDER TRACKING — ${order.orderId}`);
  console.log("├─────────────────────────────────────────┤");
  console.log(`   Customer  : ${order.customer}`);
  console.log(`   Product   : ${order.product}`);
  console.log(`   Order Date: ${order.date}`);
  console.log(`   Status    : ${order.status.toUpperCase()}`);
  console.log("├─────────────────────────────────────────┤");
  console.log(`   📌 ${details.message}`);
  console.log(`   ➡️  ${details.nextStep}`);
  console.log("└─────────────────────────────────────────┘");
}

// Show all orders summary
function showAllOrders() {
  console.log("\n📦 ALL ORDERS SUMMARY");
  console.log("────────────────────────────────────────────────────────────");
  console.log(`${"Order ID".padEnd(10)} ${"Customer".padEnd(18)} ${"Product".padEnd(22)} ${"Status"}`);
  console.log("────────────────────────────────────────────────────────────");

  orders.forEach((order) => {
    const { icon } = getStatusDetails(order.status);
    console.log(
      `${order.orderId.padEnd(10)} ${order.customer.padEnd(18)} ${order.product.padEnd(22)} ${icon} ${order.status.toUpperCase()}`
    );
  });
}

// ---- Test Cases ----
showAllOrders();
trackOrder("ORD001"); // Delivered
trackOrder("ORD003"); // Processing
trackOrder("ORD005"); // Pending
trackOrder("ORD004"); // Cancelled
trackOrder("ORD999"); // Not found
