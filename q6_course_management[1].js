// ============================================================
// Q6. Course Management Feature
// Concepts: Arrays, Functions (add/remove/search courses)
// ============================================================

// Initial course list
let courses = [
  { id: "C001", title: "JavaScript Fundamentals",  instructor: "Mr. Sharma",  duration: "4 weeks",  enrolled: 120 },
  { id: "C002", title: "React for Beginners",       instructor: "Ms. Verma",   duration: "6 weeks",  enrolled: 95  },
  { id: "C003", title: "Node.js & Express",         instructor: "Mr. Patel",   duration: "5 weeks",  enrolled: 78  },
  { id: "C004", title: "MongoDB Essentials",        instructor: "Ms. Gupta",   duration: "3 weeks",  enrolled: 60  },
];

// Display all courses
function displayCourses() {
  if (courses.length === 0) {
    console.log("\n📭 No courses available.");
    return;
  }
  console.log("\n📚 AVAILABLE COURSES");
  console.log("─────────────────────────────────────────────────────────────────");
  console.log(`${"ID".padEnd(7)} ${"Title".padEnd(30)} ${"Instructor".padEnd(18)} ${"Duration".padEnd(12)} Enrolled`);
  console.log("─────────────────────────────────────────────────────────────────");
  courses.forEach((course) => {
    console.log(
      `${course.id.padEnd(7)} ${course.title.padEnd(30)} ${course.instructor.padEnd(18)} ${course.duration.padEnd(12)} ${course.enrolled}`
    );
  });
  console.log(`\nTotal Courses: ${courses.length}`);
}

// Add a new course
function addCourse(id, title, instructor, duration) {
  // Check if ID already exists
  const exists = courses.find((c) => c.id === id);
  if (exists) {
    console.log(`\n❌ Course ID "${id}" already exists. Use a unique ID.`);
    return;
  }
  const newCourse = { id, title, instructor, duration, enrolled: 0 };
  courses.push(newCourse);
  console.log(`\n✅ Course Added: "${title}" (${id})`);
}

// Remove a course by ID
function removeCourse(courseId) {
  const index = courses.findIndex((c) => c.id === courseId);
  if (index === -1) {
    console.log(`\n❌ Course ID "${courseId}" not found.`);
    return;
  }
  const removed = courses.splice(index, 1);
  console.log(`\n🗑️  Course Removed: "${removed[0].title}" (${courseId})`);
}

// Search course by title keyword
function searchCourse(keyword) {
  const results = courses.filter((c) =>
    c.title.toLowerCase().includes(keyword.toLowerCase())
  );

  console.log(`\n🔍 Search Results for "${keyword}":`);
  if (results.length === 0) {
    console.log("   No matching courses found.");
  } else {
    results.forEach((c) => console.log(`   ✅ [${c.id}] ${c.title} — ${c.instructor}`));
  }
}

// Enroll a student in a course
function enrollStudent(courseId) {
  const course = courses.find((c) => c.id === courseId);
  if (!course) {
    console.log(`\n❌ Course "${courseId}" not found.`);
    return;
  }
  course.enrolled += 1;
  console.log(`\n👤 Student enrolled in "${course.title}". Total enrolled: ${course.enrolled}`);
}

// Get most popular course (highest enrollment)
function getMostPopularCourse() {
  if (courses.length === 0) {
    console.log("\n No courses found.");
    return;
  }
  const popular = courses.reduce((max, course) =>
    course.enrolled > max.enrolled ? course : max
  );
  console.log(`\n🏆 Most Popular Course: "${popular.title}" with ${popular.enrolled} students.`);
}

// ---- Test Cases ----
displayCourses();

addCourse("C005", "Python for Data Science", "Dr. Rao", "8 weeks");
addCourse("C001", "Duplicate Course", "Mr. X", "1 week"); // Duplicate ID

removeCourse("C004");     // Remove MongoDB
removeCourse("C999");     // Not found

searchCourse("node");     // Search Node.js
searchCourse("react");    // Search React
searchCourse("python");   // Search Python

enrollStudent("C001");
enrollStudent("C002");
enrollStudent("C002");
enrollStudent("C999");    // Not found

getMostPopularCourse();
displayCourses();         // Final state
