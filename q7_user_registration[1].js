// ============================================================
// Q7. User Registration Module
// Concepts: Objects, Functions, Variables
// ============================================================

// Simulated user database
const userDatabase = [];

// Generate a unique user ID
function generateUserId() {
  return "USR" + Date.now().toString().slice(-6);
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate phone number (10 digits)
function isValidPhone(phone) {
  const phoneRegex = /^[6-9]\d{9}$/; // Indian mobile format
  return phoneRegex.test(phone);
}

// Validate age (must be 18+)
function isValidAge(age) {
  return typeof age === "number" && age >= 18 && age <= 120;
}

// Check if email already exists
function emailExists(email) {
  return userDatabase.some((user) => user.email === email);
}

// Create a user object
function createUserObject(name, email, phone, age, role) {
  return {
    userId: generateUserId(),
    name: name,
    email: email,
    phone: phone,
    age: age,
    role: role || "user", // default role is 'user'
    isActive: true,
    registeredAt: new Date().toLocaleString(),
  };
}

// Main registration function
function registerUser(name, email, phone, age, role) {
  console.log(`\n--- Registering: ${name} ---`);

  // Validate name
  if (!name || name.trim().length < 2) {
    console.log("❌ Error: Name must be at least 2 characters.");
    return null;
  }

  // Validate email
  if (!isValidEmail(email)) {
    console.log("❌ Error: Invalid email format.");
    return null;
  }

  // Check duplicate email
  if (emailExists(email)) {
    console.log(`❌ Error: Email "${email}" is already registered.`);
    return null;
  }

  // Validate phone
  if (!isValidPhone(phone)) {
    console.log("❌ Error: Phone must be a valid 10-digit Indian mobile number.");
    return null;
  }

  // Validate age
  if (!isValidAge(age)) {
    console.log("❌ Error: Age must be 18 or above.");
    return null;
  }

  // Create and save user object
  const newUser = createUserObject(name.trim(), email.toLowerCase(), phone, age, role);
  userDatabase.push(newUser);

  console.log(`✅ User registered successfully!`);
  console.log(`   User ID   : ${newUser.userId}`);
  console.log(`   Name      : ${newUser.name}`);
  console.log(`   Email     : ${newUser.email}`);
  console.log(`   Phone     : ${newUser.phone}`);
  console.log(`   Age       : ${newUser.age}`);
  console.log(`   Role      : ${newUser.role}`);
  console.log(`   Registered: ${newUser.registeredAt}`);

  return newUser;
}

// Display all registered users
function displayAllUsers() {
  console.log("\n👥 REGISTERED USERS");
  console.log("──────────────────────────────────────────────────────────");
  if (userDatabase.length === 0) {
    console.log("  No users registered yet.");
    return;
  }
  userDatabase.forEach((user, index) => {
    console.log(`  ${index + 1}. [${user.userId}] ${user.name} | ${user.email} | ${user.role}`);
  });
  console.log(`\n  Total Users: ${userDatabase.length}`);
}

// Find user by email
function findUserByEmail(email) {
  const user = userDatabase.find((u) => u.email === email.toLowerCase());
  if (user) {
    console.log(`\n🔍 User Found: ${user.name} (${user.userId})`);
  } else {
    console.log(`\n🔍 No user found with email: ${email}`);
  }
  return user;
}

// ---- Test Cases ----
registerUser("Aarav Sharma", "aarav@example.com",  "9876543210", 25, "admin");
registerUser("Priya Singh",  "priya@example.com",  "8765432109", 22, "user");
registerUser("Rajan Mehta",  "rajan@example.com",  "7654321098", 17);         // ❌ Underage
registerUser("Sneha Patel",  "aarav@example.com",  "9988776655", 28);         // ❌ Duplicate email
registerUser("X",            "bad-email",           "1234",      25);          // ❌ Invalid name + email + phone
registerUser("Vikram Verma", "vikram@example.com", "9123456780", 30, "user");

displayAllUsers();
findUserByEmail("priya@example.com");
findUserByEmail("unknown@example.com");
