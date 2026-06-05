// ============================================================
// Q10. Customer Feedback Storage System
// Concepts: Arrays, Objects, Functions
// ============================================================

// Feedback storage (Array of Objects)
let feedbackList = [];
let feedbackIdCounter = 1;

// Create a feedback object
function createFeedback(customerName, productId, productName, rating, comment, category) {
  return {
    feedbackId: `FB${String(feedbackIdCounter++).padStart(4, "0")}`,
    customerName: customerName,
    productId: productId,
    productName: productName,
    rating: rating,           // 1 to 5
    comment: comment,
    category: category,       // 'product', 'delivery', 'support', 'website'
    sentiment: getSentiment(rating),
    submittedAt: new Date().toLocaleString(),
  };
}

// Determine sentiment from rating
function getSentiment(rating) {
  if (rating >= 4) return "Positive 😊";
  else if (rating === 3) return "Neutral 😐";
  else return "Negative 😞";
}

// Add a new feedback
function addFeedback(customerName, productId, productName, rating, comment, category) {
  // Validate rating
  if (rating < 1 || rating > 5) {
    console.log("❌ Rating must be between 1 and 5.");
    return null;
  }
  if (!customerName || !comment) {
    console.log("❌ Customer name and comment are required.");
    return null;
  }

  const feedback = createFeedback(customerName, productId, productName, rating, comment, category);
  feedbackList.push(feedback);
  console.log(`✅ Feedback submitted! ID: ${feedback.feedbackId} | Rating: ${"⭐".repeat(rating)}`);
  return feedback;
}

// Get all feedbacks for a product
function getFeedbackByProduct(productId) {
  const results = feedbackList.filter((f) => f.productId === productId);
  console.log(`\n📋 Feedbacks for Product "${productId}" (${results.length} found):`);
  if (results.length === 0) {
    console.log("   No feedback available for this product.");
    return;
  }
  results.forEach((f) => {
    console.log(`   [${f.feedbackId}] ${"⭐".repeat(f.rating)} — ${f.customerName}: "${f.comment}"`);
  });
}

// Get average rating for a product
function getAverageRating(productId) {
  const results = feedbackList.filter((f) => f.productId === productId);
  if (results.length === 0) {
    console.log(`\n⚠️  No feedback found for product "${productId}".`);
    return 0;
  }
  const total = results.reduce((sum, f) => sum + f.rating, 0);
  const avg = (total / results.length).toFixed(1);
  console.log(`\n⭐ Average Rating for Product "${productId}": ${avg}/5 (based on ${results.length} reviews)`);
  return avg;
}

// Get feedbacks by sentiment
function getFeedbackBySentiment(sentimentType) {
  const results = feedbackList.filter((f) => f.sentiment.toLowerCase().includes(sentimentType.toLowerCase()));
  console.log(`\n📊 "${sentimentType}" Feedbacks (${results.length} found):`);
  results.forEach((f) => {
    console.log(`   [${f.feedbackId}] ${f.productName} — ${f.customerName} ${"⭐".repeat(f.rating)}: "${f.comment}"`);
  });
}

// Display full feedback report
function displayFeedbackReport() {
  console.log("\n💬 CUSTOMER FEEDBACK REPORT");
  console.log("────────────────────────────────────────────────────────────────────");
  console.log(`${"ID".padEnd(10)} ${"Customer".padEnd(18)} ${"Product".padEnd(20)} ${"Rating".padEnd(10)} Sentiment`);
  console.log("────────────────────────────────────────────────────────────────────");

  feedbackList.forEach((f) => {
    console.log(
      `${f.feedbackId.padEnd(10)} ${f.customerName.padEnd(18)} ${f.productName.padEnd(20)} ${"⭐".repeat(f.rating).padEnd(10)} ${f.sentiment}`
    );
  });

  const avgOverall = (feedbackList.reduce((sum, f) => sum + f.rating, 0) / feedbackList.length).toFixed(1);
  console.log("────────────────────────────────────────────────────────────────────");
  console.log(`Total Feedbacks: ${feedbackList.length} | Overall Average: ${avgOverall}/5`);
}

// ---- Test Cases: Add Feedbacks ----
console.log("📥 Submitting Feedbacks...\n");
addFeedback("Aarav Sharma",  "P001", "Wireless Mouse",      5, "Excellent product! Works perfectly.",         "product");
addFeedback("Priya Singh",   "P001", "Wireless Mouse",      4, "Good quality but packaging could be better.", "product");
addFeedback("Rajan Mehta",   "P002", "Laptop Stand",        3, "Average build quality. Expected more.",       "product");
addFeedback("Sneha Patel",   "P002", "Laptop Stand",        2, "Wobbly and not sturdy at all.",               "product");
addFeedback("Vikram Verma",  "P003", "Mechanical Keyboard", 5, "Typing feel is amazing! Love it.",            "product");
addFeedback("Anjali Kumar",  "P001", "Wireless Mouse",      1, "Stopped working in 2 days. Very disappointed.","support");
addFeedback("Deepak Gupta",  "P003", "Mechanical Keyboard", 4, "Fast delivery and great packing.",            "delivery");
addFeedback("",              "P001", "Wireless Mouse",      3, "Average",                                     "product"); // ❌ No name
addFeedback("Rohit Verma",   "P001", "Wireless Mouse",      6, "Great!",                                     "product"); // ❌ Invalid rating

// ---- Display Reports ----
displayFeedbackReport();
getFeedbackByProduct("P001");
getFeedbackByProduct("P002");
getAverageRating("P001");
getAverageRating("P003");
getFeedbackBySentiment("Negative");
getFeedbackBySentiment("Positive");
