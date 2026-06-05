// ============================================================
// Q9. Movie Ticket Booking Price Calculator
// Concepts: Functions, Operators, Conditional Statements
// ============================================================

// Movie and seat configuration
const movies = {
  M001: { title: "Pushpa 2",      language: "Hindi", rating: "U/A", duration: "3h 21m" },
  M002: { title: "Singham Again", language: "Hindi", rating: "U/A", duration: "2h 52m" },
  M003: { title: "Devara",        language: "Telugu", rating: "U/A", duration: "2h 56m" },
};

const seatCategories = {
  recliner: { label: "Recliner",   basePrice: 500 },
  premium:  { label: "Premium",    basePrice: 300 },
  executive:{ label: "Executive",  basePrice: 200 },
  balcony:  { label: "Balcony",    basePrice: 150 },
};

const showTimeMultipliers = {
  morning:  { label: "Morning (Before 12PM)",   multiplier: 0.85 }, // 15% off
  matinee:  { label: "Matinee (12PM - 4PM)",    multiplier: 0.95 }, // 5% off
  evening:  { label: "Evening (4PM - 8PM)",     multiplier: 1.00 }, // Normal price
  night:    { label: "Night Show (After 8PM)",  multiplier: 1.15 }, // 15% premium
};

// Calculate price per ticket
function calculateTicketPrice(seatType, showTime, isWeekend) {
  const seat = seatCategories[seatType];
  const show = showTimeMultipliers[showTime];

  if (!seat || !show) return 0;

  let price = seat.basePrice * show.multiplier;

  // Weekend surcharge (10% extra on Sat/Sun)
  if (isWeekend) {
    price = price * 1.10;
  }

  return Math.round(price);
}

// Calculate convenience fee
function calculateConvenienceFee(totalAmount) {
  if (totalAmount <= 500) return 30;
  else if (totalAmount <= 1000) return 50;
  else return 75;
}

// Apply promo code discount
function applyPromoCode(code, amount) {
  const promoCodes = {
    FIRST50:  { type: "flat",    value: 50  },
    MOVIE20:  { type: "percent", value: 20  },
    PAYTM100: { type: "flat",    value: 100 },
  };

  const promo = promoCodes[code ? code.toUpperCase() : ""];
  if (!promo) return { discount: 0, message: "Invalid or no promo code." };

  let discount = 0;
  if (promo.type === "flat") {
    discount = Math.min(promo.value, amount); // Can't discount more than total
  } else if (promo.type === "percent") {
    discount = Math.round((amount * promo.value) / 100);
  }

  return { discount, message: `Promo "${code.toUpperCase()}" applied: -₹${discount}` };
}

// Main booking function
function bookTickets(movieId, seatType, showTime, numTickets, isWeekend, promoCode) {
  const movie = movies[movieId];
  const seat = seatCategories[seatType];
  const show = showTimeMultipliers[showTime];

  if (!movie || !seat || !show || numTickets <= 0) {
    console.log("❌ Invalid booking details provided.");
    return;
  }

  const pricePerTicket = calculateTicketPrice(seatType, showTime, isWeekend);
  const subtotal = pricePerTicket * numTickets;
  const { discount, message: promoMessage } = applyPromoCode(promoCode, subtotal);
  const afterDiscount = subtotal - discount;
  const convenienceFee = calculateConvenienceFee(afterDiscount);
  const gst = Math.round(convenienceFee * 0.18); // 18% GST on convenience fee only
  const grandTotal = afterDiscount + convenienceFee + gst;

  console.log("\n╔═══════════════════════════════════════════════╗");
  console.log("        🎬 MOVIE TICKET BOOKING RECEIPT");
  console.log("╠═══════════════════════════════════════════════╣");
  console.log(`   Movie     : ${movie.title}`);
  console.log(`   Language  : ${movie.language}  |  Rating: ${movie.rating}`);
  console.log(`   Show Time : ${show.label}`);
  console.log(`   Seat Type : ${seat.label}`);
  console.log(`   Day Type  : ${isWeekend ? "Weekend 🗓️" : "Weekday"}`);
  console.log(`   Tickets   : ${numTickets}`);
  console.log("╠═══════════════════════════════════════════════╣");
  console.log(`   Price/Ticket     : ₹${pricePerTicket}`);
  console.log(`   Subtotal (${numTickets}x)   : ₹${subtotal}`);
  console.log(`   ${promoMessage}`);
  console.log(`   After Discount   : ₹${afterDiscount}`);
  console.log(`   Convenience Fee  : ₹${convenienceFee}`);
  console.log(`   GST (18%)        : ₹${gst}`);
  console.log("╠═══════════════════════════════════════════════╣");
  console.log(`   💰 TOTAL PAYABLE : ₹${grandTotal}`);
  console.log("╚═══════════════════════════════════════════════╝");
}

// ---- Test Cases ----
bookTickets("M001", "recliner",  "night",   2, true,  "MOVIE20");  // Weekend, Night, Promo
bookTickets("M002", "premium",   "matinee", 3, false, "FIRST50");  // Weekday, Matinee, Promo
bookTickets("M003", "balcony",   "morning", 4, false, "");         // Morning, No promo
bookTickets("M001", "executive", "evening", 1, true,  "PAYTM100"); // Weekend, Evening
