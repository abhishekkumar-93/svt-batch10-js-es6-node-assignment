// ============================================================
// Q2. Product Total Price Calculator — E-Commerce Cart
// Concepts: Operators, Functions, Variables
// ============================================================

// Cart items with name, price, and quantity
const cart = [
  { id: 1, name: "Wireless Headphones", price: 2999, quantity: 1 },
  { id: 2, name: "USB-C Cable",         price: 299,  quantity: 3 },
  { id: 3, name: "Laptop Stand",        price: 1499, quantity: 2 },
  { id: 4, name: "Mechanical Keyboard", price: 3499, quantity: 1 },
];

// Discount codes available
const discountCodes = {
  SAVE10: 10,   // 10% off
  FLAT200: 200, // Flat ₹200 off (applied as fixed amount)
  SUMMER20: 20, // 20% off
};

// Calculate subtotal of the entire cart
function calculateSubtotal(cartItems) {
  let subtotal = 0;
  for (let i = 0; i < cartItems.length; i++) {
    subtotal += cartItems[i].price * cartItems[i].quantity;
  }
  return subtotal;
}

// Apply discount code and return discount amount
function applyDiscount(subtotal, code) {
  const upperCode = code.toUpperCase();
  if (!discountCodes[upperCode]) {
    console.log(`⚠️  Discount code "${code}" is invalid.`);
    return 0;
  }

  const discountValue = discountCodes[upperCode];
  // If discount > 100, treat as flat amount; otherwise treat as percentage
  if (discountValue > 100) {
    console.log(`✅ Code applied: Flat ₹${discountValue} off`);
    return discountValue;
  } else {
    const discountAmount = (subtotal * discountValue) / 100;
    console.log(`✅ Code applied: ${discountValue}% off = ₹${discountAmount.toFixed(2)}`);
    return discountAmount;
  }
}

// Calculate tax (18% GST)
function calculateTax(amount) {
  const TAX_RATE = 0.18;
  return amount * TAX_RATE;
}

// Calculate shipping charge
function calculateShipping(subtotal) {
  const FREE_SHIPPING_THRESHOLD = 2000;
  const SHIPPING_CHARGE = 99;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
}

// Print cart bill
function printBill(cartItems, discountCode = "") {
  console.log("\n========== 🛒 E-COMMERCE CART BILL ==========");
  console.log(`${"Item".padEnd(25)} ${"Qty".padEnd(6)} ${"Price".padEnd(10)} ${"Total"}`);
  console.log("----------------------------------------------");

  cartItems.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    console.log(
      `${item.name.padEnd(25)} ${String(item.quantity).padEnd(6)} ₹${String(item.price).padEnd(9)} ₹${itemTotal}`
    );
  });

  console.log("----------------------------------------------");

  const subtotal = calculateSubtotal(cartItems);
  const discountAmount = discountCode ? applyDiscount(subtotal, discountCode) : 0;
  const afterDiscount = subtotal - discountAmount;
  const tax = calculateTax(afterDiscount);
  const shipping = calculateShipping(subtotal);
  const grandTotal = afterDiscount + tax + shipping;

  console.log(`Subtotal:          ₹${subtotal.toFixed(2)}`);
  console.log(`Discount:         -₹${discountAmount.toFixed(2)}`);
  console.log(`Tax (18% GST):    +₹${tax.toFixed(2)}`);
  console.log(`Shipping:         +₹${shipping.toFixed(2)}`);
  console.log("==============================================");
  console.log(`GRAND TOTAL:       ₹${grandTotal.toFixed(2)}`);
  console.log("==============================================\n");
}

// ---- Test Cases ----
printBill(cart);                // No discount
printBill(cart, "SAVE10");     // 10% discount
printBill(cart, "FLAT200");    // Flat ₹200 off
printBill(cart, "BADCODE");    // Invalid code
