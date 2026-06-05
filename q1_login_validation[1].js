// ============================================================
// Q1. Login Validation System
// Concepts: Variables, Conditional Statements, Functions
// ============================================================

// Simulated database of registered users
const registeredUsers = [
  { username: "admin", password: "Admin@123", role: "admin" },
  { username: "john_doe", password: "John#456", role: "user" },
  { username: "jane_smith", password: "Jane$789", role: "user" },
];

// Function to validate username format
function isValidUsername(username) {
  return username.length >= 4 && username.length <= 20;
}

// Function to validate password format
function isValidPassword(password) {
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*]/.test(password);
  const isLongEnough = password.length >= 6;
  return hasUppercase && hasLowercase && hasNumber && hasSpecialChar && isLongEnough;
}

// Main login function
function login(username, password) {
  console.log(`\n--- Login Attempt for: "${username}" ---`);

  // Step 1: Check if fields are empty
  if (!username || !password) {
    console.log("❌ Error: Username and password are required.");
    return { success: false, message: "Fields cannot be empty." };
  }

  // Step 2: Validate format
  if (!isValidUsername(username)) {
    console.log("❌ Error: Username must be 4-20 characters.");
    return { success: false, message: "Invalid username format." };
  }

  if (!isValidPassword(password)) {
    console.log("❌ Error: Password must have uppercase, lowercase, number, and special character.");
    return { success: false, message: "Weak password format." };
  }

  // Step 3: Check credentials against database
  const user = registeredUsers.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    console.log(`✅ Login Successful! Welcome, ${user.username}. Role: ${user.role}`);
    return { success: true, message: "Login successful.", role: user.role };
  } else {
    console.log("❌ Login Failed: Incorrect username or password.");
    return { success: false, message: "Invalid credentials." };
  }
}

// ---- Test Cases ----
login("admin", "Admin@123");         // ✅ Successful - admin
login("john_doe", "John#456");       // ✅ Successful - user
login("john_doe", "wrongpass");      // ❌ Wrong password
login("ab", "short");                // ❌ Invalid format
login("", "");                       // ❌ Empty fields
login("unknown", "Unknown@99");      // ❌ User not found
