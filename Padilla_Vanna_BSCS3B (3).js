// Student information using variables
let studentName = "Vanna";
let age = 20;
let course = "BSCS";

// Arrays containing subjects, grades, and activities
let subjects = ["Web Development", "Java", "Database"];
let grades = [95, 88, 92];
let activities = ["Activities", "Midterm", "Final Exam"];

// Check if the student is 18 or older
if (age >= 18) {
    console.log(studentName + " is already an adult.");
}

// Check if the student's course is BSCS
if (course === "BSCS") {
    console.log(studentName + " is a Computer Science student.");
}

// Check if the Web Development grade is passing
if (grades[0] >= 75) {
    console.log("Web Development: Passed");
}

// Display all subjects using a for loop
console.log("My Subjects:");
for (let i = 0; i < subjects.length; i++) {
    console.log(subjects[i]);
}

// Display all grades using a for loop
console.log("My Grades:");
for (let i = 0; i < grades.length; i++) {
    console.log(grades[i]);
}

// Display all activities using a for loop
console.log("My Activities:");
for (let i = 0; i < activities.length; i++) {
    console.log(activities[i]);
}