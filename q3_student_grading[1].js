// ============================================================
// Q3. Student Result Grading System
// Concepts: if-else Conditions, Functions, Variables
// ============================================================

// List of students with their marks (out of 100)
const students = [
  { name: "Aarav Sharma",   marks: { math: 92, science: 88, english: 79, history: 85, computer: 95 } },
  { name: "Priya Singh",    marks: { math: 74, science: 68, english: 80, history: 72, computer: 76 } },
  { name: "Rajan Mehta",    marks: { math: 55, science: 60, english: 52, history: 58, computer: 63 } },
  { name: "Sneha Patel",    marks: { math: 45, science: 38, english: 50, history: 42, computer: 40 } },
  { name: "Vikram Verma",   marks: { math: 30, science: 28, english: 35, history: 22, computer: 31 } },
];

// Get letter grade based on percentage
function getGrade(percentage) {
  if (percentage >= 90) {
    return "A+";
  } else if (percentage >= 80) {
    return "A";
  } else if (percentage >= 70) {
    return "B";
  } else if (percentage >= 60) {
    return "C";
  } else if (percentage >= 50) {
    return "D";
  } else {
    return "F";
  }
}

// Get remarks based on grade
function getRemarks(grade) {
  if (grade === "A+") return "Outstanding 🏆";
  else if (grade === "A")  return "Excellent ⭐";
  else if (grade === "B")  return "Good 👍";
  else if (grade === "C")  return "Average 📘";
  else if (grade === "D")  return "Below Average ⚠️";
  else                     return "FAIL ❌ - Needs Improvement";
}

// Calculate total and percentage for a student
function calculateResult(student) {
  const subjectMarks = Object.values(student.marks);
  const total = subjectMarks.reduce((sum, mark) => sum + mark, 0);
  const maxMarks = subjectMarks.length * 100;
  const percentage = (total / maxMarks) * 100;
  const grade = getGrade(percentage);
  const remarks = getRemarks(grade);
  const passed = grade !== "F";

  return { total, maxMarks, percentage: percentage.toFixed(2), grade, remarks, passed };
}

// Print result card for a student
function printResultCard(student) {
  const result = calculateResult(student);

  console.log("\n╔══════════════════════════════════════════╗");
  console.log(`   📋 RESULT CARD — ${student.name}`);
  console.log("╠══════════════════════════════════════════╣");

  for (const [subject, mark] of Object.entries(student.marks)) {
    const subjectGrade = getGrade(mark);
    console.log(`   ${subject.charAt(0).toUpperCase() + subject.slice(1).padEnd(12)}: ${String(mark).padStart(3)}/100  [${subjectGrade}]`);
  }

  console.log("╠══════════════════════════════════════════╣");
  console.log(`   Total Marks   : ${result.total} / ${result.maxMarks}`);
  console.log(`   Percentage    : ${result.percentage}%`);
  console.log(`   Overall Grade : ${result.grade}`);
  console.log(`   Status        : ${result.passed ? "✅ PASSED" : "❌ FAILED"}`);
  console.log(`   Remarks       : ${result.remarks}`);
  console.log("╚══════════════════════════════════════════╝");
}

// Print all students
students.forEach(printResultCard);

// Print class summary
console.log("\n📊 CLASS SUMMARY");
console.log("─────────────────────────────────────────");
students.forEach((student) => {
  const result = calculateResult(student);
  console.log(`${student.name.padEnd(20)} | ${result.percentage}% | Grade: ${result.grade} | ${result.passed ? "PASS" : "FAIL"}`);
});
