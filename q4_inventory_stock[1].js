// ============================================================
// Q4. Inventory Stock Checking Feature
// Concepts: Variables, Conditional Statements, Functions
// ============================================================

// Product inventory database
const inventory = [
  { id: "P001", name: "Wireless Mouse",    category: "Electronics", stock: 150, minStock: 20 },
  { id: "P002", name: "Office Chair",      category: "Furniture",   stock: 8,   minStock: 10 },
  { id: "P003", name: "Notebook (200pg)",  category: "Stationery",  stock: 0,   minStock: 50 },
  { id: "P004", name: "HDMI Cable",        category: "Electronics", stock: 5,   minStock: 15 },
  { id: "P005", name: "Standing Desk",     category: "Furniture",   stock: 25,  minStock: 5  },
  { id: "P006", name: "USB Hub 4-Port",    category: "Electronics", stock: 0,   minStock: 10 },
  { id: "P007", name: "Blue Pen Pack",     category: "Stationery",  stock: 200, minStock: 30 },
];

// Check stock status of a single product
function checkStockStatus(product) {
  if (product.stock === 0) {
    return { status: "OUT OF STOCK", label: "🔴", canOrder: false };
  } else if (product.stock < product.minStock) {
    return { status: "LOW STOCK",    label: "🟡", canOrder: true  };
  } else {
    return { status: "IN STOCK",     label: "🟢", canOrder: true  };
  }
}

// Display stock status for a specific product by ID
function checkProductStock(productId) {
  const product = inventory.find((p) => p.id === productId);

  if (!product) {
    console.log(`❌ Product ID "${productId}" not found in inventory.`);
    return;
  }

  const { status, label, canOrder } = checkStockStatus(product);

  console.log(`\n📦 Product: ${product.name} [${product.id}]`);
  console.log(`   Category  : ${product.category}`);
  console.log(`   Stock     : ${product.stock} units`);
  console.log(`   Min Stock : ${product.minStock} units`);
  console.log(`   Status    : ${label} ${status}`);
  console.log(`   Can Order : ${canOrder ? "✅ Yes" : "❌ No — Restock required"}`);
}

// Display full inventory report
function displayInventoryReport() {
  console.log("\n╔═══════════════════════════════════════════════════════════╗");
  console.log("              📋 FULL INVENTORY STOCK REPORT");
  console.log("╠═══════════════════════════════════════════════════════════╣");
  console.log(` ${"ID".padEnd(7)} ${"Product Name".padEnd(22)} ${"Stock".padEnd(8)} ${"Status"}`);
  console.log("───────────────────────────────────────────────────────────");

  let outOfStockCount = 0;
  let lowStockCount = 0;
  let inStockCount = 0;

  inventory.forEach((product) => {
    const { status, label } = checkStockStatus(product);

    if (status === "OUT OF STOCK") outOfStockCount++;
    else if (status === "LOW STOCK") lowStockCount++;
    else inStockCount++;

    console.log(
      ` ${product.id.padEnd(7)} ${product.name.padEnd(22)} ${String(product.stock).padEnd(8)} ${label} ${status}`
    );
  });

  console.log("╠═══════════════════════════════════════════════════════════╣");
  console.log(`  ✅ In Stock: ${inStockCount}  |  🟡 Low Stock: ${lowStockCount}  |  🔴 Out of Stock: ${outOfStockCount}`);
  console.log("╚═══════════════════════════════════════════════════════════╝");
}

// Add stock to a product
function restockProduct(productId, quantity) {
  const product = inventory.find((p) => p.id === productId);
  if (!product) {
    console.log(`❌ Product ID "${productId}" not found.`);
    return;
  }
  product.stock += quantity;
  console.log(`\n🔄 Restocked "${product.name}": +${quantity} units → New stock: ${product.stock}`);
}

// ---- Test Cases ----
displayInventoryReport();
checkProductStock("P003"); // Out of Stock
checkProductStock("P002"); // Low Stock
checkProductStock("P005"); // In Stock
checkProductStock("P999"); // Not Found

restockProduct("P003", 100); // Restock
checkProductStock("P003");   // Check again after restock
